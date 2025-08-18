# Postgres Test Database
Container which can be useed locally for testing and validation rather than running against the actual database.

### Getting Started
These instructions cover the usage of postgres inside a docker container.

### Prerequisites
In order to run this container you'll need docker installed.

### Usage

### Schema

The schema used to initialize the database is provided as schema.sql

```shell
docker compose run -d
```
Or you can emit the `-d` flag in order to view any errors produced.

To confirm that the schema was correctly applied you can use
```shell
psql -h localhost -p 5432 -U test_user -d test_db
```
To access the created databse.

### Database Settings
user: test_user
password: test_password
database: test_db
port: 5432
