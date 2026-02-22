# Stage 1: Build
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

# Copia i file di progetto e ripristina le dipendenze
COPY ["SalesTaxes.API/SalesTaxes.API.csproj", "SalesTaxes.API/"]
COPY ["SalesTaxes.Application/SalesTaxes.Application.csproj", "SalesTaxes.Application/"]
COPY ["SalesTaxes.Domain/SalesTaxes.Domain.csproj", "SalesTaxes.Domain/"]
RUN dotnet restore "SalesTaxes.API/SalesTaxes.API.csproj"

# Copia tutto il resto e compila
COPY . .
WORKDIR "/src/SalesTaxes.API"
RUN dotnet build "SalesTaxes.API.csproj" -c Release -o /app/build

# Stage 2: Publish
FROM build AS publish
RUN dotnet publish "SalesTaxes.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Stage 3: Final Image
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENV ASPNETCORE_URLS=http://+:5010
EXPOSE 5010
ENTRYPOINT ["dotnet", "SalesTaxes.API.dll"]
