FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY OrderManagement.Domain/*.csproj OrderManagement.Domain/
COPY OrderManagement.Infrastructure/*.csproj OrderManagement.Infrastructure/
COPY OrderManagement.Worker/*.csproj OrderManagement.Worker/

RUN dotnet restore OrderManagement.Worker/OrderManagement.Worker.csproj

COPY . .

RUN dotnet build OrderManagement.Domain/OrderManagement.Domain.csproj -c Release
RUN dotnet build OrderManagement.Infrastructure/OrderManagement.Infrastructure.csproj -c Release
RUN dotnet publish OrderManagement.Worker/OrderManagement.Worker.csproj -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "OrderManagement.Worker.dll"]
