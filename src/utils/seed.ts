import { generateId } from './ids';
import type { AppState } from '../types';

export const createSeedState = (): AppState => {
    const boardId = generateId();
    const board2Id = generateId();

    const card1Id = generateId();
    const card2Id = generateId();
    const card3Id = generateId();
    const card4Id = generateId();
    const card5Id = generateId();

    return {
        version: 2,
        activeBoardId: boardId,
        activityLog: [
            { id: generateId(), action: 'board_created', target: 'Monicca - SaaS Product', timestamp: new Date(Date.now() - 86400000).toISOString() },
            { id: generateId(), action: 'card_created', target: 'Set up project structure', timestamp: new Date(Date.now() - 72000000).toISOString() },
            { id: generateId(), action: 'card_created', target: 'Design component hierarchy', timestamp: new Date(Date.now() - 60000000).toISOString() },
            { id: generateId(), action: 'card_moved', target: 'Implement drag and drop', detail: 'Todo → In Progress', timestamp: new Date(Date.now() - 36000000).toISOString() },
            { id: generateId(), action: 'card_created', target: 'Create README', timestamp: new Date(Date.now() - 18000000).toISOString() },
        ],
        boards: [
            {
                id: boardId,
                name: 'Monicca - SaaS Product',
                type: 'team',
                columns: [
                    { id: generateId(), title: 'To Do', cardIds: [card1Id, card2Id, card3Id] },
                    { id: generateId(), title: 'In Progress', cardIds: [card4Id] },
                    { id: generateId(), title: 'Done', cardIds: [card5Id] },
                ],
            },
            {
                id: board2Id,
                name: 'Personal Tasks',
                type: 'personal',
                columns: [
                    { id: generateId(), title: 'Todo', cardIds: [] },
                    { id: generateId(), title: 'In Progress', cardIds: [] },
                    { id: generateId(), title: 'Done', cardIds: [] },
                ],
            },
        ],
        cards: {
            [card1Id]: {
                id: card1Id,
                title: 'Set up project structure',
                description: 'Initialize the React project with TypeScript and configure the build tooling.',
                priority: 'high',
                createdAt: new Date(Date.now() - 72000000).toISOString(),
                subtasks: [
                    { id: generateId(), title: 'Initialize Vite + React', done: true },
                    { id: generateId(), title: 'Install dependencies', done: true },
                    { id: generateId(), title: 'Configure TypeScript', done: false },
                    { id: generateId(), title: 'Set up ESLint', done: false },
                ],
                comments: [
                    { id: generateId(), text: 'Let\'s use Vite for the dev server.', author: 'Test User', createdAt: new Date(Date.now() - 50000000).toISOString() },
                ],
            },
            [card2Id]: {
                id: card2Id,
                title: 'Design component hierarchy',
                description: 'Plan the component tree and data flow for the Kanban board.',
                priority: 'medium',
                createdAt: new Date(Date.now() - 60000000).toISOString(),
                subtasks: [
                    { id: generateId(), title: 'Draw wireframes', done: true },
                    { id: generateId(), title: 'Define state shape', done: true },
                    { id: generateId(), title: 'Create component map', done: true },
                ],
                comments: [],
            },
            [card3Id]: {
                id: card3Id,
                title: 'Design Homepage',
                description: 'Create the homepage design with landing sections and animations.',
                priority: 'medium',
                createdAt: new Date(Date.now() - 48000000).toISOString(),
                subtasks: [
                    { id: generateId(), title: 'Hero section mockup', done: true },
                    { id: generateId(), title: 'Feature section', done: false },
                    { id: generateId(), title: 'Footer design', done: false },
                    { id: generateId(), title: 'Responsive check', done: false },
                ],
                comments: [],
            },
            [card4Id]: {
                id: card4Id,
                title: 'Implement drag and drop',
                description: 'Integrate dnd-kit for card and column movement.',
                priority: 'high',
                createdAt: new Date(Date.now() - 36000000).toISOString(),
                subtasks: [
                    { id: generateId(), title: 'Install dnd-kit', done: true },
                    { id: generateId(), title: 'Sortable cards', done: true },
                    { id: generateId(), title: 'Cross-column drag', done: true },
                    { id: generateId(), title: 'Drag overlay', done: true },
                    { id: generateId(), title: 'Column reorder', done: false },
                    { id: generateId(), title: 'Touch support', done: false },
                    { id: generateId(), title: 'Keyboard nav', done: false },
                    { id: generateId(), title: 'Polish animations', done: false },
                ],
                comments: [
                    { id: generateId(), text: 'dnd-kit is working. Need to add cross-column drag.', author: 'Test User', createdAt: new Date(Date.now() - 20000000).toISOString() },
                    { id: generateId(), text: 'Cross-column is done! Moving to overlay.', author: 'Test User', createdAt: new Date(Date.now() - 10000000).toISOString() },
                ],
            },
            [card5Id]: {
                id: card5Id,
                title: 'Create README',
                description: 'Write project documentation with setup instructions.',
                priority: 'low',
                createdAt: new Date(Date.now() - 18000000).toISOString(),
                subtasks: [
                    { id: generateId(), title: 'Write introduction', done: true },
                    { id: generateId(), title: 'Add setup steps', done: true },
                ],
                comments: [],
            },
        },
    };
};
