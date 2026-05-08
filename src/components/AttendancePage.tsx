import * as React from 'react';
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, query, where, Timestamp } from 'firebase/firestore';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const AttendancePage = () => {
    const [studentId, setStudentId] = useState('');
    const [status, setStatus] = useState('present');

    const handleLogAttendance = async () => {
        try {
            await addDoc(collection(db, 'attendance'), {
                studentId,
                date: new Date().toISOString().split('T')[0],
                status,
                entryTime: new Date().toISOString()
            });
            alert('Presença registrada!');
            setStudentId('');
        } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, 'attendance');
        }
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow">
            <h1 className="text-2xl font-bold mb-4">Registro de Presença</h1>
            <input 
                type="text" 
                value={studentId} 
                onChange={(e) => setStudentId(e.target.value)} 
                placeholder="ID do Aluno"
                className="w-full p-2 mb-4 border rounded"
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full p-2 mb-4 border rounded">
                <option value="present">Presente</option>
                <option value="late">Atrasado</option>
            </select>
            <button onClick={handleLogAttendance} className="bg-blue-600 text-white p-2 rounded">Registrar</button>
        </div>
    );
};
