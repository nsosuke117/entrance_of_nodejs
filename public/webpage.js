const btn = document.querySelector(".testbtn");

btn.addEventListener("click", () => {
  window.alert("this is test.");
});

document
  .querySelector("#form1")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const textcontent1 = document.querySelector("#textcontent1").value;

    const senddata = {
      text: textcontent1,
    };

    try {
      const response = await fetch("/", {
        // サーバーの '/' (app.post('/') に対応)
        method: "POST",
        headers: {
          // これが重要！「これから送るデータはJSON形式です」とサーバーに伝えます
          "Content-Type": "application/json",
        },
        // JavaScriptオブジェクトを JSON という文字列形式に変換して送ります
        body: JSON.stringify(senddata),
      });

      // 5. サーバーからの応答 (res.send) を受け取ります
      const result = await response.json(); // 応答をJSONとして解析

      const msg1 = JSON.stringify(result, null, 2);

      //document.querySelector("#msgbox").insertAdjacentHTML("beforeend", msg1);

      document.querySelector("#msgbox").textContent = msg1;
    } catch (error) {
      // エラーが発生した場合
      console.error("送信エラー:", error);
      alert("エラーが発生しました: " + error.message);
    }
  });
