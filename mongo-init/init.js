// test_db 데이터베이스 생성
db = db.getSiblingDB('test_db');

// 임시 컬렉션 생성
db.createCollection('test_collection');

// 임시 데이터 삽입
db.test_collection.insertMany([
    { name: "init1", value: 1 },
    { name: "init2", value: 2 }
]);

// test_db 전용 사용자 생성 (Spark/Trino에서 사용 가능)
db.createUser({
    user: "user01",
    pwd: "user01password",
    roles: [
    { role: "readWrite", db: "test_db" }
    ]
});