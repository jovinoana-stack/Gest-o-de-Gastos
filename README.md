# Gestão de Gastos - Construção (Rebuild Profissional)

Aplicação reconstruída com foco em:
- dashboard executivo premium (paleta bege elegante)
- separação de entradas, lançamentos e financiamento
- módulo de reembolso do construtor com recebimentos parciais
- base de arquitetura preparada para Supabase

## Stack
- React + TypeScript + Vite
- React Router para navegação
- Zod para validação (próxima etapa incremental)
- Supabase (schema SQL incluso em `supabase/schema.sql`, integração de SDK entra na próxima etapa)
- Supabase (schema SQL incluso em `supabase/schema.sql`)

## Rodar localmente
```bash
npm install
npm run dev
```

## Escopo implementado nesta entrega inicial
- Layout com sidebar desktop e comportamento responsivo mobile
- Dashboard com KPIs centrais
- Entradas com separação de origem do dinheiro
- Lançamentos com wizard de 5 etapas
- Reembolso do construtor com recebimento parcial e status pendente/quitado
- Financiamento com cálculo de saldo Caixa
- Base de painel admin para listas auxiliares

## Próximas iterações sugeridas
1. Substituir persistência local por Supabase real (já modelado)
2. Adicionar autenticação OTP por e-mail + modo compartilhado
3. CRUD completo do admin
4. Gráficos e relatórios avançados
