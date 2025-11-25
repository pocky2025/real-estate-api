async function runSearch() {
    const tp = document.getElementById("tp").value;
    const addr = document.getElementById("addr").value;
    const sido = document.getElementById("sido").value;
    const sigungu = document.getElementById("sigungu").value;
    const road = document.getElementById("road").value;
    const bldg = document.getElementById("bldg").value;

    const payload = {
        tp: tp,
        addr: addr,
        sido: sido,
        sigungu: sigungu,
        road: road,
        bldg: bldg
    };

    // 🚨 여기 URL에 네 FastAPI 서버 주소 넣어야 함
    const API_URL = "https://strifeless-transitionally-concha.ngrok-free.dev/api/crawl";


    document.getElementById("result-area").style.display = "block";
    document.getElementById("result-area").innerHTML = "조회 중입니다...";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        document.getElementById("result-area").innerHTML =
            "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
    } 
    catch (err) {
        document.getElementById("result-area").innerHTML = "오류 발생: " + err;
    }
}
