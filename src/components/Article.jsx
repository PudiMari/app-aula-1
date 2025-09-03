import React from 'react';
import './Article.css';

function Article({ title, text }) {
    return (
        <article className="article-card">
            <div className="article-image-placeholder"></div>
            <div className="article-content">
                <h2>{title}</h2>
                <p>{text}</p>
            </div>
        </article>
    );
}

export default Article;