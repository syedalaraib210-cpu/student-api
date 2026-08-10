const request = require("supertest");
const app = require("../app");

describe("Authentication API", () => {

    test("Register a new user", async () => {

        const response = await request(app)
            .post("/auth/register")
            .send({
                name: "Rabeeca",
                email: "rabeeca@gmail.com",
                password: "123456"
            });

        console.log(response.body);
        expect(response.statusCode).toBe(201);

    });

});