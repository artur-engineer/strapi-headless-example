# 🛍 Ecommerce Strapi CMS

This repository contains the **Strapi Headless CMS** used as the content
management system for the Ecommerce AI platform.

The CMS is containerized using Docker and runs with **SQLite** for local
development.

------------------------------------------------------------------------

## 📦 Tech Stack

-   Strapi (Headless CMS)\
-   SQLite (Development database)\
-   Docker\
-   Docker Compose

------------------------------------------------------------------------

# 🚀 How to Build and Run the Application

## Prerequisites

Make sure you have installed:

-   Docker\
-   Docker Compose

Verify installation:

``` bash
docker --version
docker compose version
```

------------------------------------------------------------------------

## 1. Clone the Repository

``` bash
git clone <your-repository-url>
cd <repository-folder>
```

------------------------------------------------------------------------

## 2. Build the Docker Image

``` bash
docker build -t ecommerce-strapi:latest .
```

This creates a local Docker image named:

`ecommerce-strapi:latest`

------------------------------------------------------------------------

## 3. Run the Application

``` bash
docker compose watch
```

This will:

-   Start the Strapi container\
-   Mount development volumes\
-   Run the CMS locally

------------------------------------------------------------------------

## 4. Open the Application

Once the container is running, open your browser and navigate to:

`http://localhost:1337`

------------------------------------------------------------------------

## 5. Create Administrator Account

On first launch:

1.  You will be prompted to create an Administrator account.\
2.  Fill in the required information.\
3.  Complete the setup.\
4.  You will be redirected to the Strapi Admin Panel.

------------------------------------------------------------------------

# 🗄 Database

This project uses **SQLite**.

### Characteristics:

-   File-based database\
-   Stored locally inside the container\
-   No external database configuration required\
-   Ideal for development and testing

⚠ For production environments, it is recommended to use PostgreSQL or
another managed database.

------------------------------------------------------------------------

# 🔄 Stopping and Resetting the Application

To stop the application:

``` bash
docker compose down
```

To stop and remove all stored data:

``` bash
docker compose down -v
```

⚠ This will permanently delete all stored content.

------------------------------------------------------------------------

# 🏗 Architecture Context

This CMS is part of a larger system:

    Strapi CMS → .NET Backend → Vector Store → AI Chat Assistant

Strapi manages structured content (Products, Categories), while the .NET
backend handles:

-   Data synchronization\
-   Embedding generation\
-   Vector search\
-   AI orchestration

------------------------------------------------------------------------

# ✅ Application URL

After successful startup, the CMS is available at:

`http://localhost:1337`

You are now ready to configure content types and connect the CMS to your
backend services.
