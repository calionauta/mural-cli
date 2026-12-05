# Ecoautoria Mural

Script para criar o mural completo do jogo **Ecoautoria** no Mural.co

## O que é

Este script cria automaticamente no Mural.co:
- 4 áreas coloridas representando as fases do jogo
- Widgets informativos sobre cartas e regras
- Template reutilizável para futuros jogos

## Pré-requisitos

```bash
# Instalar mural-cli
npm install -g mural-cli

# Configurar token
export MURAL_API_TOKEN="seu-token-aqui"
```

## Uso

### Opção 1: Script Automático

```bash
./create-ecoautoria-mural.sh <workspace_id>
```

Ou com workspace configurado:

```bash
export MURAL_WORKSPACE_ID="seu-workspace-id"
./create-ecoautoria-mural.sh
```

### Opção 2: Bulk Create

```bash
mural-cli bulk:create -f ecoautoria-bulk.json
```

### Opção 3: Comandos Manuais

```bash
# 1. Criar mural
mural-cli create -t "Ecoautoria - Jogo de Testemunho Narrativo"

# 2. Anotar o ID e criar fases (exemplo)
mural-cli widget:add -m MURAL_ID -t area \
  --text "FASE 1: A História" --x 100 --y 100 \
  --width 250 --height 300 --color "#4dabf7"

# Ver create-ecoautoria-mural.sh para todos os comandos
```

## Estrutura do Mural

```
┌────────────────────────────────────────────────────────────────┐
│                    ECOAUTORIA                                   │
│              Máximo 1h30 de duração                            │
├──────────┬──────────┬──────────┬──────────┬───────────────────┤
│  FASE 1  │   →→→    │  FASE 2  │   →→→    │     FASE 3        │
│   📖     │          │   💫     │          │      🪞           │
│          │          │          │          │                   │
│ ~25min   │          │ ~25min   │          │     ~10min        │
├──────────┴──────────┴──────────┴──────────┴───────────────────┤
│  🎬 Ação  │ 🔍 Contexto │ 👁️ Percepção │ 💡 Selos │ ⭐ Objeto  │
│  10 cards │  10 cards   │  10 cards      │ 35 cards │ Cliente   │
└────────────────────────────────────────────────────────────────┘
```

## Conteúdo Criado

| Elemento | Quantidade |
|----------|-----------|
| Áreas de fases | 4 |
| Sticky notes informativos | 5+ |
| Textos de regras | 2 |
| Título principal | 1 |
| Arrows de conexão | 3 |

## Arquivos

- `create-ecoautoria-mural.sh` - Script bash completo
- `ecoautoria-bulk.json` - Definição para bulk create
- `README.md` - Esta documentação

## Após Criar

1. Acesse o mural em: `https://app.mural.co/t/<workspace>/m/<mural_id>`
2. Convide participantes
3. Prepare as cartas físicas ou use versão digital
4. Comece o jogo!

## Referências

- **Ecoautoria**: Jogo de testemunho narrativo
- **Baseado em**: Prática de Testemunhas Externas de Michael White (Dulwich Centre)
- **Inspirado em**: Narratopia de Cynthia Kurtz
- **Versão**: v0.3.0

---

Criado com ❤️ usando mural-cli
