# Playbook Algoritmo Instagram 2026 – Landing Page

## Visão geral
Esta pasta contém a **landing page de alta conversão** para o seu produto low‑ticket sobre o algoritmo do Instagram 2026.  
- `index.html` – estrutura completa com SEO, tipografia, seções e CTA.
- `style.css` – design premium (glassmorphism, cores vibrantes, responsivo).
- `script.js` – interatividade (accordion FAQ, smooth scroll). 
- `assets/` – imagens geradas:
  - `hero_instagram_2026.png` – mockup 3D da capa do eBook + planner.
  - `ebook_cover.png` – capa do eBook.
  - `planner_screenshot.png` – captura do planner offline.

## Como versionar no **GitHub**
```bash
# dentro da pasta da landing page
cd "c:/Users/icmme/Downloads/PAGINA DE VENDAS PLAYBOOK INSTAGRAM ORGANICO ESTRATÉGICO"

git init                     # cria repositório local
git add .
git commit -m "Versão inicial da landing page"

# Crie um repositório vazio no GitHub (ex.: username/instagram‑playbook)
# e adicione a URL como remote
git remote add origin https://github.com/SEU_USUARIO/instagram-playbook.git

git branch -M main
git push -u origin main   # envia para o GitHub
```

## Deploy na **Hostinger**
Existem duas formas simples:

### 1️⃣ Upload via **FTP / File Manager**
1. Acesse o painel da Hostinger → *Arquivos → Gerenciador de Arquivos* (ou use um cliente FTP como FileZilla). 
2. Crie uma pasta pública (ex.: `public_html/instagram-playbook`).
3. Envie todo o conteúdo da pasta **landing page** (incluindo `assets/`).
4. O site ficará disponível em `https://seusubdominio.hostinger.com` ou no domínio configurado.

### 2️⃣ **Deploy direto do GitHub** (Hostinger → *Deploy Git*)
1. No painel da Hostinger, vá em **Hospedagem → Gerenciar → Deploy Git**.
2. Selecione “Conectar com GitHub”, autorize o acesso e escolha o repositório `instagram‑playbook`.
3. Defina a branch (`main`) e o diretório destino (`public_html`).
4. Salve. A Hostinger puxará o código e atualizará automaticamente a cada push.

## Próximos ajustes (opcional)
- Substituir os placeholders de **nome do produto**, **preço**, **texto do CTA** e **link de checkout** no `index.html`.
- Trocar as imagens de placeholder (`ebook_cover.png`, `planner_screenshot.png`) por versões finais, caso deseje.
- Ajustar cores ou tipografia de acordo com a identidade visual da sua marca.

---
**Tudo pronto!** Basta seguir os passos acima para colocar a página no ar e começar a captar vendas.
