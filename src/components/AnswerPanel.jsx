import { useState, useRef, useEffect } from 'react';

export const AnswerPanel = ({content}) => {
    const secretCode = 'ENIGMA';
    const [inputValues, setInputValues] = useState(['', '', '', '', '', '']);
    const [isCorrect, setIsCorrect] = useState(null); // To track if the code is correct
    const inputRefs = useRef([]); // Array of refs for the inputs
    const panelRef = useRef(null); // Ref for the answerPanel

    const handleInputChange = (index, value) => {
        const updatedValues = [...inputValues];
        updatedValues[index] = value;
        setInputValues(updatedValues);

        // Automatically focus the next input if the current one is filled
        if (value && index < inputRefs.current.length - 1) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, event) => {
        if (event.key === 'Backspace' && !inputValues[index] && index > 0) {
            // If backspace is pressed and the current input is empty, focus the previous input
            inputRefs.current[index - 1].focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent form submission
        const combinedCode = inputValues.join('').toUpperCase(); // Combine all input values
        if (combinedCode === secretCode) {
            setIsCorrect(true); // Code is correct
        } else {
            setIsCorrect(false); // Code is incorrect
        }
    };

    const handleClickOutside = (event) => {
        if (panelRef.current && !panelRef.current.contains(event.target)) {
            // If the click is outside the panel, hide it
            panelRef.current.style.display = 'none';
        }
    };

    useEffect(() => {
        // Add event listener for clicks
        document.addEventListener('mousedown', handleClickOutside);

        // Cleanup event listener on component unmount
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div id='answerPanel' ref={panelRef}>
            {isCorrect === true ? (
                // Display "Bravo" if the code is correct
                <p style={{ color: 'green', fontSize: '1rem', textAlign: 'center' }}>{content.answerPanelSuccess1}<br /><br />{content.answerPanelSuccess2}</p>
            ) : (
                // Display the form and feedback if the code is incorrect or not yet submitted
                <>
                    <p>
                    {content.answerPanel1}
                    </p>
                    <br />
                    <p>
                    {content.answerPanel2}<span className="bold"> 651222711</span>
                    </p>
                    <form onSubmit={handleSubmit}>
                        <span>
                            {inputValues.map((value, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    value={value}
                                    onChange={(e) => handleInputChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)} // Handle backspace
                                    ref={(el) => (inputRefs.current[index] = el)} // Assign ref to each input
                                />
                            ))}
                        </span>
                        <br />
                        <input type="submit" value={content.answerPanelBtn} />
                    </form>
                    {isCorrect === false && (
                        <p style={{ color: 'red' }}>{content.answerPanelFail}</p>
                    )}
                </>
            )}
        </div>
    );
};

export default AnswerPanel;