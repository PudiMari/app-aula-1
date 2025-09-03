import React from 'react';
import Article from './Article';

function MainContent() {
    const loremIpsum = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

    return (
        <main className="main-content">
            <Article
                title="Primeiro Artigo"
                text={loremIpsum}
            />
            <Article
                title="Segundo Artigo da Lista"
                text="Este é um texto diferente para mostrar como as props funcionam. Cada componente Article pode ter seu próprio conteúdo."
            />
            <Article
                title="Terceiro e Último Artigo"
                text={loremIpsum}
            />
        </main>
    );
}

export default MainContent;