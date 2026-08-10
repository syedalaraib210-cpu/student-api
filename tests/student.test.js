const request = require("supertest");
const app = require("../app");

describe("Student API", () => {

    test("GET / should return welcome message", async () => {

        const response = await request(app).get("/");

        console.log(response.body);

        expect(response.statusCode).toBe(200);

        expect(response.text).toBe("Welcome to home page");

    });

});