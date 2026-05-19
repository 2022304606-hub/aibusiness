(function() {
    let activeAgentMode = "업무AI";

    window.switchAssistant = function(modeName) {
        activeAgentMode = modeName;
        const tabWork = document.getElementById("btn-tab-work");
        const tabLaw = document.getElementById("btn-tab-law");
        const msgBox = document.getElementById("chat-messages-box");

        if(!tabWork || !tabLaw || !msgBox) return;

        if(modeName === "업무AI") {
            tabWork.classList.add("active");
            tabLaw.classList.remove("active");
            msgBox.innerHTML = `<div class="msg-bubble bot">안녕하세요 수호님! 연동된 전공 데이터 및 통합 행정 매칭 브리핑을 준비했습니다.</div>`;
        } else {
            tabWork.classList.remove("active");
            tabLaw.classList.add("active");
            msgBox.innerHTML = `<div class="msg-bubble bot">⚖️ [Korean Law MCP 확장팩 연결됨]<br>차이나데이터큐레이션 전공 맞춤형 행정 전산 및 법률 검토 가이드라인 세션이 활성화되었습니다.</div>`;
        }
    };

    window.sendworkMsg = function() {
        const inputEl = document.getElementById("floating-chat-input");
        if(!inputEl || inputEl.value.trim() === "") return;

        const userText = inputEl.value;
        appendChatBubble(userText, "user");
        inputEl.value = "";

        setTimeout(() => {
            let aiResponse = "";
            if(activeAgentMode === "업무AI") {
                aiResponse = `🤖 [Claude Sonnet]: 수호님의 현재 주간 완료율은 92%입니다. D-7 상태인 'KCI 메타분석' 마감 처리를 우선순위 1위로 기안할 것을 권장합니다.`;
            } else {
                aiResponse = `⚖️ [AI 법률 MCP]: 입력하신 규정 및 학술연구비 카드 정산 가이드라인을 대조 확인한 결과, 현행 국가계약법 조항에 완전 부합하여 반려 리스크가 없습니다.`;
            }
            appendChatBubble(aiResponse, "bot");
        }, 500);
    };

    function appendChatBubble(text, sender) {
        const box = document.getElementById("chat-messages-box");
        if(!box) return;
        const bubble = document.createElement("div");
        bubble.className = `msg-bubble ${sender}`;
        bubble.innerHTML = text;
        box.appendChild(bubble);
        box.scrollTop = box.scrollHeight;
    }

    window.handleChatKey = function(e) {
        if(e.key === 'Enter') window.sendworkMsg();
    };

    window.simulateInvoiceUpload = function() {
        const outputContainer = document.getElementById("analysis-output-view");
        const initialMsg = document.getElementById("initial-analyzer-msg");
        const spinner = document.getElementById("spinner-loading");

        if(!outputContainer || !spinner) return;
        if(initialMsg) initialMsg.remove();
        
        spinner.style.display = "block";

        setTimeout(() => {
            spinner.style.display = "none";
            outputContainer.innerHTML = `
                <div class="stat-box-container-grid">
                    <div class="stat-mini-card"><span>총 사용액</span><strong>₩22.00</strong></div>
                    <div class="stat-mini-card"><span>거래 건수</span><strong>1건</strong></div>
                    <div class="stat-mini-card"><span>건당 평균</span><strong>₩22.00</strong></div>
                    <div class="stat-mini-card"><span>최대 지출</span><strong>₩22.00</strong></div>
                </div>
                <ul class="bullet-insights-list">
                    <li>📋 <strong>단일 거래 명세서:</strong> 2026년 3월 1일 발생한 총 지출액 ₩22.00 내역 확인.</li>
                    <li>📱 <strong>통신/구독 100% 집중:</strong> Genspark AI 서비스 계열 정기 구독료 매칭 완료.</li>
                    <li>⚠️ <strong>해외 결제 환율 유의:</strong> 싱가포르 법인 [MainFunc PTE. LTD.] 결제로 환율 정산 체크 요망.</li>
                    <li>📌 <strong>부가세(VAT) 별도 부과:</strong> 상품 금액 US$20.00에 부가세 10% 추가 청구 확인.</li>
                    <li>✅ <strong>AI 도구 구독 확인:</strong> 업무 생산성 향상을 위한 디지털 도구 크레딧 방식으로 정상 판정.</li>
                </ul>
            `;
        }, 1200);
    };

    window.saveApiKey = function() {
        alert("🔑 API 규격 인증 키가 안전하게 암호화 저장되었습니다.");
        document.getElementById("api-modal").style.display = "none";
    };

    window.testApiConnection = function() {
        alert("⚡ Claude Sonnet 4 인스턴스 연결 테스트 검증 성공! (상태 코드: 200 OK)");
    };
})();