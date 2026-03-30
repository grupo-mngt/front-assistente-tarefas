This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Assistente de Tarefas

Esta aplicação exibe projetos e tarefas de um banco Supabase. Atualmente, usa dados mocados para desenvolvimento.

### Funcionalidades

- Header com o nome da aplicação
- Filtros por status de projeto e tarefa
- Projetos exibidos como accordions expansíveis
- Tarefas listadas dentro de cada projeto
- Cores indicativas de status (bolinhas coloridas)

### Status e Cores

- **Projetos**: active (verde), paused (amarelo), done (cinza)
- **Tarefas**: pending (azul), doing (laranja), done (verde)

### Como usar dados reais do Supabase

1. Preencha as variáveis no `.env`:
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_API_KEY=your_supabase_api_key
   ```
2. No arquivo `app/page.tsx`, descomente as linhas relacionadas ao Supabase e comente as de mockData.
3. Certifique-se de que as tabelas `projects` e `tasks` existem no Supabase com as colunas descritas.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
