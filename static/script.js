function runSearch() {
    const tp = document.getElementById("tp").value;
    const addr = document.getElementById("addr").value;
    const sido = document.getElementById("sido").value;
    const sigungu = document.getElementById("sigungu").value;
    const road = document.getElementById("road").value;
    const bldg = document.getElementById("bldg").value;

    fetch("/api/crawl", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ tp, addr, sido, sigungu, road, bldg })
    })
    .then(res => res.json())
    .then(data => {
        const area = document.getElementById("result-area");

        if (!data.success) {
            area.style.display = "block";
            area.innerHTML = "<b>결과 없음 또는 주소 불일치</b>";
            return;
        }

        const d = data.data;

        area.style.display = "block";
        area.innerHTML = `
            <h3>검색 결과</h3>
            <p>전용면적: ${d["전용면적"]}</p>
            <p>계약기간: ${d["계약기간"]}</p>
            <p>보증금: ${d["보증금"]}</p>
            <p>월세: ${d["월세"]}</p>
            <p>종전보증금: ${d["종전보증금"]}</p>
            <p>종전월세: ${d["종전월세"]}</p>
        `;
    });
}
