#!/bin/bash
# Script para criar o Mural do jogo Ecoautoria
# Uso: ./create-ecoautoria-mural.sh <workspace_id>

WORKSPACE_ID=${1:-"$MURAL_WORKSPACE_ID"}

if [ -z "$WORKSPACE_ID" ]; then
  echo "❌ Workspace ID é obrigatório"
  echo "Uso: ./create-ecoautoria-mural.sh <workspace_id>"
  echo "Ou defina: export MURAL_WORKSPACE_ID=<id>"
  exit 1
fi

if [ -z "$MURAL_API_TOKEN" ]; then
  echo "❌ MURAL_API_TOKEN não configurado"
  echo "Defina: export MURAL_API_TOKEN=<seu_token>"
  exit 1
fi

echo "🎨 Criando Mural do Ecoautoria..."
echo "Workspace: $WORKSPACE_ID"
echo ""

# 1. Criar o mural principal
echo "1️⃣ Criando mural principal..."
mural-cli create \
  -t "Ecoautoria - Jogo de Testemunho Narrativo" \
  -w "$WORKSPACE_ID" \
  -o ecoautoria-mural.json

if [ ! -f ecoautoria-mural.json ]; then
  echo "❌ Falha ao criar mural"
  exit 1
fi

# Extrair ID do mural
MURAL_ID=$(cat ecoautoria-mural.json | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
if [ -z "$MURAL_ID" ]; then
  echo "❌ Não foi possível extrair ID do mural"
  exit 1
fi

echo "✅ Mural criado: $MURAL_ID"
echo ""

# 2. Criar áreas para as 4 fases
echo "2️⃣ Criando áreas das fases..."

# Fase 1 - A História
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t area \
  --text "FASE 1: A História\n📖\nCarta Ação + Contexto + Percepção\n~25min" \
  --x 100 \
  --y 100 \
  --width 250 \
  --height 300 \
  --color "#4dabf7"

# Fase 2 - Testemunhas
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t area \
  --text "FASE 2: Testemunhas\n💫\nRefletindo com Selos\n35 cartas de selos\n~25min" \
  --x 400 \
  --y 100 \
  --width 250 \
  --height 300 \
  --color "#ffd43b"

# Fase 3 - Reflexão
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t area \
  --text "FASE 3: Reflexão\n🪞\nCliente Reflete\n~10min" \
  --x 700 \
  --y 100 \
  --width 250 \
  --height 300 \
  --color "#e0d4f7"

# Fase 4 - Todos Juntos
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t area \
  --text "FASE 4: Todos Juntos\n🌿\nOpcional\n~15min" \
  --x 1000 \
  --y 100 \
  --width 250 \
  --height 300 \
  --color "#d0f0c0"

echo "✅ Áreas criadas"
echo ""

# 3. Adicionar título e descrição
echo "3️⃣ Adicionando título e descrição..."

mural-cli widget:add \
  -m "$MURAL_ID" \
  -t title \
  --text "ECOAUTORIA" \
  --x 600 \
  --y 50 \
  --width 200 \
  --height 50

mural-cli widget:add \
  -m "$MURAL_ID" \
  -t text \
  --text "Máximo 1h30 de duração total" \
  --x 550 \
  --y 450 \
  --width 300 \
  --height 30

# 4. Criar seta/objeto do cliente
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t sticky_note \
  --text "⭐ OBJETO DO CLIENTE" \
  --x 200 \
  --y 500 \
  --width 200 \
  --height 80 \
  --color "#fff9db"

echo "✅ Widgets adicionados"
echo ""

# 5. Adicionar informações das cartas
echo "4️⃣ Adicionando informações das cartas..."

# Cartas de Ação
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t sticky_note \
  --text "🎬 10 Cartas de Ação\nBaralho de início" \
  --x 100 \
  --y 550 \
  --width 180 \
  --height 80 \
  --color "#d0ebff"

# Cartas de Contexto
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t sticky_note \
  --text "🔍 10 Cartas de Contexto\nEnriquecimento de fatos" \
  --x 300 \
  --y 550 \
  --width 180 \
  --height 80 \
  --color "#d0f0c0"

# Cartas de Percepção
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t sticky_note \
  --text "👁️ 10 Cartas de Percepção\nEnriquecimento de significados" \
  --x 500 \
  --y 550 \
  --width 180 \
  --height 80 \
  --color "#e0d4f7"

# Selos
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t sticky_note \
  --text "💡 20 Selos Metáforas\n🧠 5 Ressonância\n📚 5 Aprendizado\n❤️ 5 Tocados\nTotal: 35 selos" \
  --x 700 \
  --y 550 \
  --width 200 \
  --height 120 \
  --color "#fff3bf"

# Regras
mural-cli widget:add \
  -m "$MURAL_ID" \
  -t text \
  --text "📋 REGRAS:\n• Sem aplausos/elogios genéricos\n• Sem dar conselhos\n• Sem interpretação teórica\n• Tom subjuntivo: talvez, possivelmente" \
  --x 950 \
  --y 550 \
  --width 250 \
  --height 120

echo "✅ Cartas e regras adicionadas"
echo ""

# 6. Criar mural como template
echo "5️⃣ Criando template do jogo..."
mural-cli template:create \
  -m "$MURAL_ID" \
  -t "Ecoautoria - Template do Jogo"

echo ""
echo "🎉 Mural do Ecoautoria criado com sucesso!"
echo ""
echo "📊 Resumo:"
echo "  • Mural ID: $MURAL_ID"
echo "  • 4 áreas de fases"
echo "  • 4+ widgets informativos"
echo "  • Template criado para reuso"
echo ""
echo "🔗 Acesse em: https://app.mural.co/t/<workspace>/m/$MURAL_ID"
echo ""
echo "💡 Próximos passos:"
echo "  1. Abra o mural no navegador"
echo "  2. Convide participantes"
echo "  3. Use as cartas durante o jogo!"
