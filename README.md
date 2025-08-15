# 📦 Order Management System (OMS)

Um sistema simples de **gestão de pedidos** desenvolvido com:

* **Backend:** .NET 7+, Entity Framework Core, PostgreSQL, Azure Service Bus
* **Frontend:** React + TailwindCSS
* **Banco de Dados:** PostgreSQL
* **Mensageria:** Azure Service Bus
* **Containerização:** Docker Compose

---

## 📂 Estrutura do Projeto

```
.
├── OrderManagement.Api/        # Backend (.NET API)
├── OrderManagementFront/  # Frontend (React + TailwindCSS)
├── docker-compose.yml           # Orquestração de containers (DB + Worker)
└── README.md
```

---

## 🚀 Como Executar o Projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/Fleishmann/proj-OMS.git
cd proj-OMS
```

### 2️⃣ Configurar o appsettings.json

No projeto `OrderManagement.Api`, edite o arquivo `appsettings.json`:

```json
{
  "ConnectionStrings": {
    "Postgres": "Host=postgres;Port=5432;Database=orderdb;Username=postgres;Password=senha_ficticia"
  },
  "AzureServiceBus": {
    "ConnectionString": "Endpoint=ficticio.servicebus.windows.net/;SharedAccessKeyName=RootManageSharedAccessKey;SharedAccessKey=chave_ficticia"
  }
}
```

> ⚠️ Use valores fictícios no README. Substitua por suas credenciais reais no seu ambiente local.

### 3️⃣ Ajustar o docker-compose.yml

No arquivo `docker-compose.yml`, o Docker irá iniciar **somente o banco e o worker**:

```yaml
services:
  postgres:
    image: postgres:15
    container_name: ordermanagement-db
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: senha_ficticia
      POSTGRES_DB: orderdb
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  ordermanagement-worker:
    build:
      context: ./OrderManagement
      dockerfile: OrderManagement.Worker/Dockerfile
    container_name: ordermanagement-worker
    depends_on:
      - postgres
    environment:
      - ConnectionStrings__DefaultConnection=Host=postgres;Port=5432;Database=orderdb;Username=postgres;Password=senha_ficticia
      - AzureServiceBus__ConnectionString=Endpoint=ficticio.servicebus.windows.net/;SharedAccessKeyName=RootManageSharedAccessKey;SharedAccessKey=chave_ficticia
    restart: always

volumes:
  pgdata:
```

💡 **Dica:** Os valores do worker devem coincidir com os do `appsettings.json`.

### 4️⃣ Subir containers com Docker

```bash
docker-compose up --build
```

Isso irá iniciar:

* PostgreSQL
* Worker .NET responsável por processar mensagens do Azure Service Bus

> ⚠️ A API e o Frontend **não estão dentro do Docker**. Eles devem ser executados localmente:

* **API:** dentro do `OrderManagement.Api` via `dotnet run`
* **Frontend:** dentro do `OrderManagementFront` via `npm start` ou `yarn start`

### 5️⃣ Aplicar migrations no banco

O projeto já possui migrations criadas. Para criar as tabelas no banco do Docker:

```bash
cd OrderManagement.Api
dotnet ef database update
```

> Isso irá sincronizar o banco com as migrations existentes. Não é necessário apagar as migrations atuais.

### 6️⃣ Acessar o projeto

* **API:** [http://localhost:7262/swagger](http://localhost:7262/swagger)
* **Frontend:** [http://localhost:5173](http://localhost:5173)

---

## 🛠 Tecnologias Utilizadas

* .NET 7+
* Entity Framework Core
* PostgreSQL
* Azure Service Bus
* React
* TailwindCSS
* Docker & Docker Compose

---

## 📜 Licença

Este projeto está sob a licença MIT.
