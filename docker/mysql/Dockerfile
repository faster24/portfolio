FROM mysql:8.0

ENV MYSQL_DATABASE=portfolio
ENV MYSQL_USER=mcp
ENV MYSQL_PASSWORD=mcp123
ENV MYSQL_ROOT_PASSWORD=root

COPY init.sql /docker-entrypoint-initdb.d/init.sql
