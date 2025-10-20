# Usa uma imagem base oficial do Nginx com Alpine Linux (que é bem leve)
FROM nginx:alpine

# Copia os arquivos estáticos (HTML, JS) da pasta atual do projeto 
# para o diretório padrão do Nginx que serve o conteúdo web.
COPY . /usr/share/nginx/html
