const {Client} = require("pg");
process.loadEnvFile();

const SQL = `
    DROP TABlE IF EXISTS comments;
    DROP TABLE IF EXISTS posts;
    DROP TABLE IF EXISTS users;
    CREATE TABLE IF NOT EXISTS users
    (
        userid    INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        username  VARCHAR(50),
        email     VARCHAR(50),
        password  VARCHAR(255),
        isauthor  BOOLEAN NOT NULL DEFAULT FALSE
    );
    CREATE TABLE IF NOT EXISTS posts
    (
        postid      INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        title       VARCHAR(255),
        post        TEXT NOT NULL,
        date        DATE DEFAULT CURRENT_DATE,
        time        TIME DEFAULT CURRENT_TIME,
        userid      INTEGER REFERENCES users (userid),
        isPublished BOOLEAN NOT NULL
    );
    CREATE TABLE IF NOT EXISTS comments
    (
        commentid INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        comment   VARCHAR(250),
        postid    INTEGER REFERENCES posts (postid),
        date      DATE DEFAULT CURRENT_DATE,
        time      TIME DEFAULT CURRENT_TIME,
        userid    INTEGER REFERENCES users (userid)
    );
`;

async function main() {
    console.log("seeding...");
    const client = new Client({
        connectionString: `postgresql://${process.env.ROLE_NAME}:${process.env.ROLE_PASS}@localhost:5432/blog_api`,
    });
    await client.connect()
    await client.query(SQL);
    await client.end();
    console.log("done");
}

main();