import { describe, expect, test } from 'vitest';
import type { Repository as GithubRepository } from '@octokit/graphql-schema';
import { mapRepoNode } from '../src/repos';

const node = (updatedAt: string, pushedAt?: string | null) =>
    ({
        owner: { login: 'octocat' },
        name: 'hello-world',
        updatedAt,
        pushedAt,
    }) as GithubRepository;

const lastActivityAt = (updatedAt: string, pushedAt?: string | null) =>
    mapRepoNode(node(updatedAt, pushedAt)).lastActivityAt.toISOString();

describe('mapRepoNode()', () => {
    test('lastActivityAt is the push when it is newer', () => {
        expect(
            lastActivityAt('2024-01-01T00:00:00Z', '2024-02-01T00:00:00Z'),
        ).toBe('2024-02-01T00:00:00.000Z');
    });

    test('lastActivityAt is the update when it is newer', () => {
        expect(
            lastActivityAt('2024-03-01T00:00:00Z', '2024-02-01T00:00:00Z'),
        ).toBe('2024-03-01T00:00:00.000Z');
    });

    test('an empty repository has no pushedAt', () => {
        expect(
            mapRepoNode(node('2024-01-01T00:00:00Z', null)).pushedAt,
        ).toBeUndefined();
        expect(lastActivityAt('2024-01-01T00:00:00Z', null)).toBe(
            '2024-01-01T00:00:00.000Z',
        );
    });
});
