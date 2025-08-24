# Postgres Test Database
Container which can be useed locally for testing and validation rather than running against the actual database.

### Getting Started
These instructions cover the usage of postgres inside a docker container.

### Prerequisites
In order to run this container you'll need docker installed.

### Usage

```shell
docker compose run -d
```
Or you can emit the `-d` flag in order to view any errors produced.

### Schema

The schema is defined programatically using drizzle. To apply the schema to an uninitialized instance of this container run
```shell
npx drizzle-kit push
```

### User Access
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
