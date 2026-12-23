# Cronograma · Retiro de Reavivamento 2.0 (Geração ID)

Página estática (HTML/CSS/JS), sem build. **Todo o conteúdo fica em `data/retiro.js`.**

## Como atualizar
1. No GitHub, abra `data/retiro.js` → lápis (Edit) → altere horários, músicas, textos.
2. Salve em *Commit changes*. Em ~1 minuto a página publicada atualiza.
3. Músicas indefinidas: `musica: "A definir"` (gera a etiqueta). Para ocultar, apague a linha.
4. Mude `atualizadoEm` a cada alteração.

## Publicar (GitHub Pages)
Repositório → Settings → Pages → Branch `main` / pasta `/ (root)`.
Endereço: `https://SEU-USUARIO.github.io/NOME-DO-REPO/` (sugestão de nome: `reavivamento-2-0`).
A página usa `noindex` (não aparece no Google). O link não deve ser compartilhado com os participantes.

## Estrutura
- `index.html` · `css/style.css` (tokens do design system) · `data/retiro.js` (conteúdo) · `assets/`
- O objeto `window.RETIRO` poderá virar JSON/API na plataforma de eventos.

## Abas
- **Discernimento**, **Sábado**, **Domingo**: `discernimento` e `dias` em `data/retiro.js`.
- **Responsáveis**: bloco `responsaveis` (área, quem, tarefas). "A definir" em `quem` gera o tom apagado.
- Palavras-chave do dia: campo `palavras` dentro do dia.
- Arte do topo: `assets/talhas.jpg`. Data/local/título: início do `data/retiro.js`.
