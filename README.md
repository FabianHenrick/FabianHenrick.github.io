# Portfólio · Fabian Henrick

Site estático (HTML, CSS e um JavaScript pequeno para as animações, sem framework) com estudos de caso, currículo e SEO.

## Estrutura
```
index.html                 página inicial (hero, projetos, stack, trajetória, contato)
projetos/*.html            estudos de caso (Portal TI, Portal FCA, Service Desk, Provisioner, Sussurradores)
cv.html                    currículo em HTML (imprime em A4)
assets/Fabian-Henrick-CV.pdf  currículo em PDF (gerado a partir do cv.html)
assets/og.png              imagem de prévia ao compartilhar o link (1200x630)
assets/shots/*.svg         telas ilustrativas com dados fictícios
assets/style.css           estilo (tema escuro roxo)
assets/app.js              animações: fundo, partículas, digitação, contadores, revelar ao rolar, abas
assets/fabian-retrato.jpg  foto (recortada e tratada para esconder crachá e painéis internos)
robots.txt, sitemap.xml    SEO
```

## Publicar no GitHub Pages (grátis)
1. Crie um repositório **público** chamado exatamente `FabianHenrick.github.io`.
2. Envie o conteúdo desta pasta para a branch `main`.
3. Em *Settings → Pages*, escolha *Deploy from a branch → main → / (root)*.
4. Em ~1 minuto o site estará em `https://fabianhenrick.github.io`.

> Se usar outro endereço (domínio próprio ou Vercel), troque `https://fabianhenrick.github.io` em todos os `.html`, no `robots.txt` e no `sitemap.xml`.

## Antes de publicar
- Opcional: prints reais com dados fictícios no lugar dos SVGs ilustrativos.

## Regenerar o PDF do currículo
Com um servidor local servindo esta pasta (ex.: `python -m http.server 8087`):
```
chrome --headless=new --no-pdf-header-footer --print-to-pdf=assets/Fabian-Henrick-CV.pdf http://localhost:8087/cv.html
```
