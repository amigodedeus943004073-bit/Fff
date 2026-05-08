import * as React from 'react';
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';

export const ContentPage = () => {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('video');
    const [isOfflineAvailable, setIsOfflineAvailable] = useState(false);
    const [contentList, setContentList] = useState<any[]>([]);
    const [isConnected, setIsConnected] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsConnected(true);
        const handleOffline = () => setIsConnected(false);
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        const fetchContent = async () => {
            const querySnapshot = await getDocs(collection(db, 'content'));
            const list: any[] = [];
            querySnapshot.forEach((doc) => {
                list.push({ id: doc.id, ...doc.data() });
            });
            setContentList(list);
        };
        fetchContent();
        
        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const handleOpenContent = (item: any) => {
        if (!isConnected && !item.isOfflineAvailable) {
            alert('Este conteúdo não está disponível offline.');
        } else {
            alert(`Abrindo ${item.title}...`);
        }
    };

    const handleAddContent = async () => {
        try {
            await addDoc(collection(db, 'content'), {
                title,
                type,
                isOfflineAvailable,
                createdAt: new Date().toISOString()
            });
            alert('Conteúdo adicionado!');
            setTitle('');
            // Optional: refresh list
        } catch (error) {
            console.error(error);
            alert('Erro ao adicionar conteúdo');
        }
    };

    return (
        <div className="space-y-6">
            <div className="p-6 bg-white rounded-lg shadow">
                <h1 className="text-2xl font-bold mb-4">Adicionar Conteúdo Educativo</h1>
                <input 
                    type="text" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                    placeholder="Título do Conteúdo"
                    className="w-full p-2 mb-4 border rounded"
                />
                <select value={type} onChange={(e) => setType(e.target.value)} className="w-full p-2 mb-4 border rounded">
                    <option value="video">Vídeo</option>
                    <option value="pdf">PDF</option>
                    <option value="quiz">Quiz</option>
                </select>
                <label className="flex items-center gap-2 mb-4">
                    <input type="checkbox" checked={isOfflineAvailable} onChange={(e) => setIsOfflineAvailable(e.target.checked)} />
                    Disponível Offline
                </label>
                <button onClick={handleAddContent} className="bg-green-600 text-white p-2 rounded">Adicionar</button>
            </div>

            <div className="p-6 bg-white rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Conteúdo Disponível {isConnected ? '(Online)' : '(Offline)'}</h2>
                <ul className="space-y-2">
                    {contentList.map((item) => {
                        const canAccess = isConnected || item.isOfflineAvailable;
                        return (
                            <li key={item.id} className={`p-4 border rounded flex justify-between items-center ${canAccess ? 'bg-slate-50' : 'bg-gray-100 opacity-70'}`}>
                                <span>
                                    <strong>{item.title}</strong> ({item.type}) 
                                    <span className="ml-2 text-sm text-gray-500">{item.isOfflineAvailable ? 'Offline' : 'Online Only'}</span>
                                </span>
                                <button 
                                    onClick={() => handleOpenContent(item)}
                                    className={`px-4 py-2 rounded ${canAccess ? 'bg-blue-600 text-white' : 'bg-gray-400 text-gray-800'}`}
                                >
                                    {canAccess ? 'Abrir' : 'Indisponível'}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};
