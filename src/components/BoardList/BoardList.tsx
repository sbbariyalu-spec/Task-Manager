import React, { useState } from 'react';
import { useBoardActions } from '../../hooks/useBoardActions';
import { useAuth } from '../../context/AuthContext';
import { IconButton } from '../ui/IconButton';
import { Button } from '../ui/Button';
import { AddBoardModal } from '../Modals/AddBoardModal';
import './BoardList.css';

export const BoardList: React.FC = () => {
    const { state, setActiveBoard, deleteBoard } = useBoardActions();
    const { user } = useAuth();
    const [showAddBoard, setShowAddBoard] = useState(false);

    const totalCards = Object.keys(state.cards).length;

    return (
        <aside className="sidebar">
            <nav className="sidebar-nav">
                <button className="sidebar-nav-item active">
                    <span className="sidebar-nav-icon">⊞</span>
                    <span className="sidebar-nav-label">My Tasks</span>
                    <span className="sidebar-nav-count">{totalCards}</span>
                </button>
                <button className="sidebar-nav-item">
                    <span className="sidebar-nav-icon">◎</span>
                    <span className="sidebar-nav-label">Activity</span>
                </button>
                <button className="sidebar-nav-item">
                    <span className="sidebar-nav-icon">⚙</span>
                    <span className="sidebar-nav-label">Settings</span>
                </button>
            </nav>

            <div className="sidebar-section-title">Boards</div>

            <div className="sidebar-boards">
                {state.boards.length === 0 ? (
                    <div className="sidebar-empty">
                        No boards yet.<br />Create one to get started.
                    </div>
                ) : (
                    state.boards.map((board) => {
                        const count = board.columns.reduce((s, c) => s + c.cardIds.length, 0);
                        return (
                            <div
                                key={board.id}
                                className={`sidebar-board-item ${board.id === state.activeBoardId ? 'active' : ''}`}
                                onClick={() => setActiveBoard(board.id)}
                            >
                                <span className="sidebar-board-hash">#</span>
                                <span className="sidebar-board-name">{board.name}</span>
                                <span className="sidebar-board-count">{count}</span>
                                <div className="sidebar-board-delete">
                                    <IconButton
                                        label="Delete"
                                        variant="danger"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (confirm(`Delete "${board.name}"?`)) deleteBoard(board.id);
                                        }}
                                    >
                                        ✕
                                    </IconButton>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            <div className="sidebar-bottom">
                <Button variant="secondary" size="sm" onClick={() => setShowAddBoard(true)}>
                    + New Board
                </Button>
            </div>

            {showAddBoard && <AddBoardModal onClose={() => setShowAddBoard(false)} />}
        </aside>
    );
};
