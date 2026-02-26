import React from 'react';
import { Header } from './Header/Header';
import { BoardList } from './BoardList/BoardList';
import { Board } from './Board/Board';

export const Dashboard: React.FC = () => {
    return (
        <>
            <Header />
            <div className="app-layout">
                <BoardList />
                <Board />
            </div>
        </>
    );
};
