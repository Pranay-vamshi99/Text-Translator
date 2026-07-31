import { useState } from "react";
import axios from "axios";

function App() {

  const [textInput, setTextInput] = useState("");
  const [selectValue, setSelectValue] = useState("");
  const [result, setResult] = useState("");

  const handleTextTranslate = async () => {
    try {
      const options = {
        method: 'POST',
        url: 'https://google-translator9.p.rapidapi.com/v2',
        headers: {
          'x-rapidapi-key': '589bf5ce0emsh4b83f6494409e6ep1a44f5jsn44e202646f40',
          'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
          'Content-Type': 'application/json'
        },
        data: {
          q: `${textInput}`,
          source: 'en',
          target: `${selectValue}`,
          format: 'text'
        }
      };

      const response = await axios.response(options)
      console.log(response?.data?.transitions?.[Number(0)]?.translatedText)
      setResult(response?.data?.transitions?.[Number(0)]?.translatedText)


    } catch (error) {
      console.log(error?.data);
      // console.log("issue with API")
      // setResult("Issue with API")
    }
  }

  console.log(textInput);
  console.log(selectValue);
  return (
    <div className="h-screen w-screen bg-slate-200 flex items-center justify-center">
      <div className="flex items-center justify-center flex-col gap-y-10 ">
        <h1 className="text-3xl text-blue-700 font-bold">
          Text Translator
        </h1>
        <div className="flex items-center justify-center flex-col gap-y-5">
          <textarea name="input-text" className="bg-white h-30 w-[500px] border border-slate-700 
          outline-none rounded-lg text-lg px-5 py-3" onChange={(e) => setTextInput(e.target.value)} />
          <textarea name="input-text" className="bg-white h-30 w-[500px] border border-slate-700 
          outline-none rounded-lg text-lg px-5 py-3" value={result} readOnly />
        </div>
        <div>
          <label htmlFor="options">Convert into : </label>
          <select name="value" className="bg-white px-2 py-1 rounded-lg border border-zinc-700
          outline-none cursor-pointer" onChange={(e) => setSelectValue(e.target.value)} >
            <option value="">Select</option>
            <option value="hi">Hindi</option>
            <option value="te">Telugu</option>
          </select>
        </div>
        <button className="bg-blue-700 text-slate-100 mx-auto w-[500px] py-2 rounded-lg 
        cursor-pointer" onClick={handleTextTranslate}>Translate</button>
      </div>
    </div>
  )
}

export default App
