# 📦 Order Management System (OMS)

Um sistema simples de **gestão de pedidos** desenvolvido com:

- **Backend:** .NET 7+, Entity Framework Core, PostgreSQL, Azure Service Bus  
- **Frontend:** React + TailwindCSS  
- **Banco de Dados:** PostgreSQL  
- **Mensageria:** Azure Service Bus  
- **Containerização:** Docker Compose  

---

## 📂 Estrutura do Projeto

.
├── OrderManagement.Api/ # Backend (.NET API)
├── order-management-frontend/ # Frontend (React + TailwindCSS)
├── docker-compose.yml # Orquestração de containers
└── README.md

yaml
Copiar
Editar

---

## 🚀 Como Executar o Projeto

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/Fleishmann/proj-OMS.git
cd proj-OMS
2️⃣ Configurar o appsettings.json
No projeto OrderManagement.Api, edite o arquivo appsettings.Development.json:

json
Copiar
Editar
{
  "ConnectionStrings": {
    "Postgres": "Host=postgres;Port=5432;Database=orderdb;Username=postgres;Password=suasenha"
  },
  "AzureServiceBus": {
    "ConnectionString": "sua_connection_string"
  }
}
3️⃣ Ajustar o docker-compose.yml
No arquivo docker-compose.yml, verifique se as credenciais do PostgreSQL estão iguais às do appsettings.json:

yaml
Copiar
Editar
services:
  postgres:
    image: postgres:15
    container_name: postgres
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: suasenha
      POSTGRES_DB: orderdb
    ports:
      - "5432:5432"
💡 Dica: A senha e o banco no appsettings.json devem ser os mesmos definidos aqui.

4️⃣ Subir containers com Docker
bash
Copiar
Editar
docker-compose up --build
Isso irá iniciar:

PostgreSQL

API .NET

Frontend React

5️⃣ Aplicar migrations no banco
O projeto já possui migrations criadas. Para criar as tabelas no banco do Docker:

bash
Copiar
Editar
cd OrderManagement.Api
dotnet ef database update
Isso irá sincronizar o banco com as migrations existentes.
Não é necessário apagar as migrations atuais.

6️⃣ Acessar o projeto
API: http://localhost:5000/swagger

Frontend: http://localhost:3000

🛠 Tecnologias Utilizadas
.NET 7+

Entity Framework Core

PostgreSQL

Azure Service Bus

React

TailwindCSS

Docker & Docker Compose

📜 Licença
Este projeto está sob a licença MIT.