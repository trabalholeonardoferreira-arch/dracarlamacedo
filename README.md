# Site da Dra. Carla Macedo
Página estática de apresentação profissional e do consultório particular. Sem servidor próprio, formulário, cookies ou rastreamento de terceiros. Todos os botões de WhatsApp apontam para o mesmo número: **+55 11 91135-8602**. Nenhuma mensagem é enviada automaticamente.

## Apresentar sem publicar
Descompacte e abra `index.html` no navegador. Deixe a pasta `assets` ao lado do arquivo. Há também uma prévia HTML em arquivo único na entrega do chat, para abrir no navegador sem descompactar. Os links externos só precisam de internet quando clicados.

## Antes de publicar
- Confirme com a Dra. o texto e o uso do retrato institucional creditado ou substitua-o por um retrato dela liberado para o site. O arquivo está em `assets/dra-carla.webp`. Atualize também o crédito dentro de `index.html`. Não foram usadas fotos de pacientes nem fotos genéricas apresentadas como consultório. O mapa ilustrado não indica ruas com precisão; o botão abre o endereço no Google Maps.
- Confirme que `dracarlamacedo.com.br` consta na conta de registro/gestão da Dra. Este domínio constava como ativo no Registro.br em 08/12/2026 e resolvia no DNS, mas referências públicas antigas apontavam o mesmo nome para uma médica homônima no Ceará. A titularidade atual não foi verificada. Não há `CNAME` e nenhum DNS foi alterado.
- A meta `noindex,nofollow` foi inserida para a apresentação; não é um mecanismo de acesso privado. Não ative o Pages para apresentar em privado. Remova essa meta apenas quando quiser que a versão pública seja indexável.
- Se ela aprovar fotos reais do espaço, prefira recepção/sala vazias, sem pacientes, prontuários, telas ou outros dados visíveis.

## Subir no GitHub Pages após aprovar
1. Coloque `index.html`, `assets/` e `.nojekyll` na raiz do repositório. Não precisa subir `REVISAO/`.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, depois a branch `main` e **/(root)**. Abra o endereço temporário oferecido pelo GitHub e teste os botões no celular.
3. Só ligue o domínio após verificar a titularidade no painel. Antes de trocar DNS, registre o estado atual e preserve os registros de e-mail, como MX e TXT. Siga [as instruções oficiais do GitHub](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) e habilite HTTPS depois da validação.
