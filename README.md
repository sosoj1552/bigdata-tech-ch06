## 📦 사용할 이미지:
  - MongoDB: 7.0
  - Trino: 436
  - Jupyter: Python 3.10 + Spark 3.5.3

## 컨테이너를 실행:
  docker-compose up --build -d

## 접속 정보:
  - Jupyter Notebook: http://localhost:8888
    - Token은 jupyter 입니다
  - Spark UI: http://localhost:4040
  - Trino UI: http://localhost:8080
  - MongoDB: mongodb://admin:password@localhost:27017

## Trino CLI 사용법:
  docker exec -it trino trino

## Trino에서 MongoDB 쿼리:
  docker exec -it trino trino --catalog mongodb --schema test_db
  trino> SHOW TABLES;
  trino> SELECT * FROM test_collection;