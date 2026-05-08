'use client'
import callOpenRouter from './idk'
import React, { useState } from 'react';
export default  function inputField () {
    const [input, setInput] = useState('');
    const [result, setResult] = useState('');
    const [error, setError] = useState('');
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setResult('');
        try {
          const call = await callOpenRouter(input)
          console.log('Result:', call)
          setResult(call)
        } catch (err) {
          console.log('Error:', err)
          setError(err.message)
        }
    }
    const handleChange = (event) => {
    setInput(event.target.value);
}
return (
<div>
<form onSubmit={handleSubmit}>
    <label>
    Name:

        <input type="text" value={input} onChange={handleChange} />  <br />
    </label>
<button type="submit" >Submit</button>
</form>
{error && <p style={{color: 'red'}}>Error: {error}</p>}
{result && <p>Translated: {result}</p>}
</div>
);
    
}
