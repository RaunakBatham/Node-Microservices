import supertest from 'supertest';
import app from '../../app';

const request = supertest(app);

describe('Root API', () => {
    it('should return 200 OK for the root endpoint', async () => {
        const response = await request.get('/');
        expect(response.status).toBe(200);
        expect(response.text).toBe('Hello World!');
    });

    it('should return 404 for non-existing endpoints', async () => {
        const response = await request.get('/non-existing');
        expect(response.status).toBe(404);
    });
});