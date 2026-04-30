import request from 'supertest';
import app from '../index.js';

test('Q1: POST /snacks creates a new snack and returns 201', async () => {
  const res = await request(app).post('/snacks').send({ name: 'Doritos', price: 3.99, quantity: 20 });
  expect(res.status).toBe(201);
  expect(res.body).toHaveProperty('id');
  expect(res.body.name).toBe('Doritos');
});

test('Q2: POST /electronics creates a new electronic and returns 201', async () => {
  const res = await request(app).post('/electronics').send({ name: 'Bluetooth Speaker', price: 49.99, quantity: 15 });
  expect(res.status).toBe(201);
  expect(res.body).toHaveProperty('id');
  expect(res.body.name).toBe('Bluetooth Speaker');
});

test('Q3: DELETE /snacks/:id deletes an existing snack and returns 200', async () => {
  const res = await request(app).delete('/snacks/10');
  expect(res.status).toBe(200);
  expect(res.body).toHaveProperty('id', 10);
});

test('Q4: DELETE /electronics/:id deletes an existing electronic and returns 200', async () => {
  const res = await request(app).delete('/electronics/10');
  expect(res.status).toBe(200);
  expect(res.body).toHaveProperty('id', 10);
});

test('Q5: PUT /snacks/:id updates an existing snack and returns 200', async () => {
  const res = await request(app).put('/snacks/1').send({ name: 'Lays' });
  expect(res.status).toBe(200);
  expect(res.body.id).toBe(1);
  expect(res.body.name).toBe('Lays');
});

test('Q6: PUT /electronics/:id updates an existing electronic and returns 200', async () => {
  const res = await request(app).put('/electronics/1').send({ name: 'AirPods' });
  expect(res.status).toBe(200);
  expect(res.body.id).toBe(1);
  expect(res.body.name).toBe('AirPods');
});
