import axios, { AxiosInstance, AxiosResponse } from 'axios';
import chalk from 'chalk';

export interface MuralConfig {
  apiToken: string;
  baseURL?: string;
}

export class MuralApi {
  private client: AxiosInstance;
  private baseURL = 'https://api.mural.co/api/public/v1';

  constructor(config?: MuralConfig) {
    const token = config?.apiToken || process.env.MURAL_API_TOKEN;
    
    if (!token) {
      throw new Error(
        'MURAL_API_TOKEN not found. Set it via:\n' +
        '  export MURAL_API_TOKEN="your-token"\n' +
        'Or run: mural-cli auth --setup'
      );
    }

    this.client = axios.create({
      baseURL: config?.baseURL || this.baseURL,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      timeout: 30000
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          throw new Error('Authentication failed. Check your MURAL_API_TOKEN.');
        }
        if (error.response?.status === 429) {
          throw new Error('Rate limit exceeded. Please wait and try again.');
        }
        throw error;
      }
    );
  }

  // Workspaces
  async getWorkspaces(): Promise<any[]> {
    const response: AxiosResponse = await this.client.get('/workspaces');
    return response.data.data || [];
  }

  async getWorkspace(id: string): Promise<any> {
    const response: AxiosResponse = await this.client.get(`/workspaces/${id}`);
    return response.data.data;
  }

  // Rooms
  async getRooms(workspaceId: string): Promise<any[]> {
    const response: AxiosResponse = await this.client.get(
      `/workspaces/${workspaceId}/rooms`
    );
    return response.data.data || [];
  }

  // Murals
  async createMural(params: {
    title: string;
    workspaceId: string;
    roomId?: string;
    templateId?: string;
  }): Promise<any> {
    const { title, workspaceId, roomId, templateId } = params;
    
    let url = `/workspaces/${workspaceId}/murals`;
    if (roomId) {
      url = `/rooms/${roomId}/murals`;
    }

    const body: any = { title };
    if (templateId) {
      body.templateId = templateId;
    }

    const response: AxiosResponse = await this.client.post(url, body);
    return response.data.data;
  }

  async getMurals(workspaceId: string, roomId?: string): Promise<any[]> {
    let url: string;
    if (roomId) {
      url = `/rooms/${roomId}/murals`;
    } else {
      url = `/workspaces/${workspaceId}/murals`;
    }

    const response: AxiosResponse = await this.client.get(url);
    return response.data.data || [];
  }

  async getMural(id: string): Promise<any> {
    const response: AxiosResponse = await this.client.get(`/murals/${id}`);
    return response.data.data;
  }

  async deleteMural(id: string): Promise<void> {
    await this.client.delete(`/murals/${id}`);
  }

  async duplicateMural(id: string, title?: string): Promise<any> {
    const body: any = {};
    if (title) {
      body.title = title;
    }

    const response: AxiosResponse = await this.client.post(
      `/murals/${id}/copy`,
      body
    );
    return response.data.data;
  }

  // Widgets
  async getWidgets(muralId: string): Promise<any[]> {
    const response: AxiosResponse = await this.client.get(
      `/murals/${muralId}/widgets`
    );
    return response.data.data || [];
  }

  async createWidget(
    muralId: string,
    type: string,
    properties: Record<string, any>
  ): Promise<any> {
    const endpoint = this.getWidgetEndpoint(type);
    const response: AxiosResponse = await this.client.post(
      `/murals/${muralId}${endpoint}`,
      properties
    );
    return response.data.data;
  }

  async deleteWidget(muralId: string, widgetId: string): Promise<void> {
    await this.client.delete(`/murals/${muralId}/widgets/${widgetId}`);
  }

  private getWidgetEndpoint(type: string): string {
    const endpoints: Record<string, string> = {
      'sticky_note': '/stickies',
      'text': '/text-boxes',
      'shape': '/shapes',
      'image': '/images',
      'area': '/areas',
      'arrow': '/arrows',
      'title': '/titles',
      'file': '/files',
      'comment': '/comments'
    };
    return endpoints[type] || '/widgets';
  }

  // Templates
  async getTemplates(workspaceId?: string): Promise<any[]> {
    let url = '/templates';
    if (workspaceId) {
      url = `/workspaces/${workspaceId}/templates`;
    }

    const response: AxiosResponse = await this.client.get(url);
    return response.data.data || [];
  }

  async createTemplate(muralId: string, title: string): Promise<any> {
    const response: AxiosResponse = await this.client.post(
      `/murals/${muralId}/template`,
      { title }
    );
    return response.data.data;
  }

  // Export
  async exportMural(
    muralId: string,
    format: 'png' | 'pdf' | 'svg'
  ): Promise<{ url: string; expiresAt: string }> {
    // Request export
    const exportResponse: AxiosResponse = await this.client.post(
      `/murals/${muralId}/exports`,
      { format }
    );

    const exportId = exportResponse.data.data.id;

    // Poll for completion
    let attempts = 0;
    const maxAttempts = 30;

    while (attempts < maxAttempts) {
      const statusResponse: AxiosResponse = await this.client.get(
        `/murals/${muralId}/exports/${exportId}`
      );

      const status = statusResponse.data.data.status;

      if (status === 'completed') {
        return {
          url: statusResponse.data.data.url,
          expiresAt: statusResponse.data.data.expiresAt
        };
      }

      if (status === 'failed') {
        throw new Error('Export failed');
      }

      // Wait 2 seconds before polling again
      await new Promise(resolve => setTimeout(resolve, 2000));
      attempts++;
    }

    throw new Error('Export timed out');
  }

  // Search
  async searchMurals(workspaceId: string, query: string): Promise<any[]> {
    const response: AxiosResponse = await this.client.get(
      `/workspaces/${workspaceId}/search/murals`,
      { params: { q: query } }
    );
    return response.data.data || [];
  }
}
