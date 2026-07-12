const parser = async (filepath, type) => {
    try {
        const response = await fetch(`http://127.0.0.1:8000/parse-${type}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ filepath })
        });
        const parsedContent = await response.json()
        return parsedContent
    } catch (err) {
        console.error(err);
    }
}

module.exports = parser