# Madeireira RJK — Landing Page

## Como rodar

```bash
npm install
npm run dev
# abre http://localhost:5173
```

## Como adicionar a logo

Coloque o arquivo da logo em `public/images/` com o nome `logo.png`.
Enquanto não estiver, aparece um fallback em SVG (telhado + RJK).

> Recomendação: PNG com fundo transparente. A logo do Instagram funciona perfeitamente.
> O CSS aplica `filter: brightness(0) invert(1)` pra renderizar em branco no header escuro.

## Build para produção

```bash
npm run build
# sobe a pasta dist/ na Vercel, Netlify ou hospedagem
```

## Personalização rápida

- **Categorias de produto:** array `categories` no topo de `src/MadeireiraRJK.jsx`
- **Cores:** objeto `C` no topo do arquivo
- **Horários:** array `hours`
- **Contatos:** constantes `PHONE_*` no topo

## Funcionalidades especiais

- **Status "Aberto/Fechado" em tempo real** — calcula automaticamente baseado nos horários e atualiza a cada minuto
- **Hoje destacado** — a linha do dia atual nos horários fica destacada em amarelo
- **Mapa interativo** — Google Maps embedado com filtro pra harmonizar com tema escuro
- **WhatsApp flutuante** — aparece ao rolar a página
