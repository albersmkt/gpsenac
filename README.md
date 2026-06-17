# Tour Institucional para Totem

Aplicacao React/Vite otimizada para exibicao vertical em tela touch, no formato 1080x1920.

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173/`.

## Trocar os videos

Os arquivos ficam em `public/videos`:

- `public/videos/01-h264.mp4`: tela inicial em loop.
- `public/videos/02-h264.mp4`: primeiro video do tour.

Para usar outros nomes ou adicionar novas telas, edite `src/config/tourScreens.js`.

Use videos em H.264/AAC para melhor compatibilidade com navegadores de totem. Arquivos HEVC/H.265 podem abrir como uma tela preta em alguns navegadores.

## Fluxo atual

1. `01.mp4` roda em tela cheia, em loop. Um toque em qualquer lugar avanca.
2. `02.mp4` roda em tela cheia uma vez. Ao terminar, avanca automaticamente.
3. A terceira tela fica em branco.

Observacao: navegadores podem bloquear autoplay com som. Em modo totem/kiosk, configure o navegador para permitir autoplay com audio para este endereco.
