export function getRandomElement<T>(array: T[]): T {
    if (!array.length) {
        throw new Error('Cannot get a random element from an empty array');
    }

    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
}
