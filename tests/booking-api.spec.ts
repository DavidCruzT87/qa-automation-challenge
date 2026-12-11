
import { expect, test } from '@playwright/test';

const baseURL = 'https://restful-booker.herokuapp.com';

test('Booking API lifecycle', async ({ request }) => {

    // Test data
    const bookingData = {
        firstname: 'John',
        lastname: 'Smith',
        totalprice: 150,
        depositpaid: true,
        bookingdates: {
            checkin: '2027-02-01',
            checkout: '2027-02-05'
        },
        additionalneeds: 'Breakfast'
    };

    const updatedBookingData = {
        ...bookingData,
        bookingdates: {
            ...bookingData.bookingdates,
            checkout: '2027-02-10'
        }
    };

    // Step 1: Authentication
    const token = await test.step('Authenticate and obtain token', async () => {

        const authResponse = await request.post(`${baseURL}/auth`, {
            data: {
                username: 'admin',
                password: 'password123'
            }
        });

        expect(authResponse.status()).toBe(200);

        const authBody = await authResponse.json();
        const token = authBody.token;

        expect(token).toBeDefined();
        expect(token).toBeTruthy();
        expect(typeof token).toBe('string');

        return token;
    });
        const commonHeaders = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': 'token=' + token
        };


    // Step 2: Create booking
    const bookingId = await test.step('Create booking and extract ID', async () => {

        const createResponse = await request.post(`${baseURL}/booking`, {
            data: bookingData
        });

        expect(createResponse.status()).toBe(200);

        const createBody = await createResponse.json();
        const bookingId = createBody.bookingid;

        expect(createBody.booking).toEqual(bookingData);
        expect(bookingId).toBeDefined();
        expect(typeof bookingId).toBe('number');
        expect(bookingId).toBeGreaterThan(0);

        return bookingId;
    });

        const bookingURL = `${baseURL}/booking/${bookingId}`;

    // Step 3: Retrieve booking
    await test.step('Retrieve and validate booking', async () => {

        const getResponse = await request.get(bookingURL);

        expect(getResponse.status()).toBe(200);

        const getBody = await getResponse.json();

        expect(getBody).toEqual(bookingData);
    });

    // Step 4: Update booking
    await test.step('Update checkout date', async () => {

        const updateResponse = await request.put(bookingURL, {
            headers: commonHeaders,
            data: updatedBookingData
        });

        expect(updateResponse.status()).toBe(200);

        const updateBody = await updateResponse.json();

        expect(updateBody).toEqual(updatedBookingData);
    });

    // Step 5: Verify updated booking
    await test.step('Verify updated booking', async () => {

        const getUpdatedResponse = await request.get(bookingURL);

        expect(getUpdatedResponse.status()).toBe(200);

        const getUpdatedBody = await getUpdatedResponse.json();

        expect(getUpdatedBody).toEqual(updatedBookingData);
    });

    // Step 6: Delete booking
    await test.step('Delete booking', async () => {

        const deleteResponse = await request.delete(bookingURL, {
            headers: commonHeaders
        });

        expect(deleteResponse.status()).toBe(201);
    });

    // Step 7: Verify deletion
    await test.step('Verify booking no longer exists', async () => {

        const getDeletedResponse = await request.get(bookingURL);

        expect(getDeletedResponse.status()).toBe(404);
    });

});
