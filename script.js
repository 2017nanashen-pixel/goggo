// 當前頁面
let currentPageNum = 1;
const totalPages = 2;

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    
    // 表單提交處理
    document.getElementById('surveyForm').addEventListener('submit', handleSubmit);
    
    // 表單驗證
    const form = document.getElementById('surveyForm');
    form.addEventListener('input', function(e) {
        if (e.target.required) {
            validateField(e.target);
        }
    });
});

// 下一頁
function nextPage() {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    
    // 驗證第一頁所有必填欄位
    if (!validatePage1()) {
        return;
    }
    
    currentPageNum = 2;
    page1.style.display = 'none';
    page2.style.display = 'block';
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 上一頁
function prevPage() {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    
    currentPageNum = 1;
    page1.style.display = 'block';
    page2.style.display = 'none';
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 更新進度條
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const currentPageSpan = document.getElementById('currentPage');
    
    const progress = (currentPageNum / totalPages) * 100;
    progressFill.style.width = progress + '%';
    currentPageSpan.textContent = currentPageNum;
}

// 驗證第一頁
function validatePage1() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const gender = document.getElementById('gender').value;
    const age = document.getElementById('age').value;
    const department = document.getElementById('department').value;
    
    if (!name) {
        showFieldError('name', '請輸入姓名');
        return false;
    }
    
    if (!email || !isValidEmail(email)) {
        showFieldError('email', '請輸入有效的電子郵件');
        return false;
    }
    
    if (!gender) {
        showFieldError('gender', '請選擇性別');
        return false;
    }
    
    if (!age || age < 1 || age > 120) {
        showFieldError('age', '請輸入有效的年齡（1-120）');
        return false;
    }
    
    if (!department) {
        showFieldError('department', '請選擇科別');
        return false;
    }
    
    return true;
}

// 驗證欄位
function validateField(field) {
    const value = field.value.trim();
    
    if (field.type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field.id, '請輸入有效的電子郵件');
        return false;
    }
    
    if (field.type === 'number' && value) {
        const num = parseInt(value);
        if (field.id === 'age' && (num < 1 || num > 120)) {
            showFieldError(field.id, '請輸入有效的年齡（1-120）');
            return false;
        }
    }
    
    clearFieldError(field.id);
    return true;
}

// 顯示欄位錯誤
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.style.borderColor = '#dc2626';
    
    // 移除舊的錯誤訊息
    const oldError = field.parentElement.querySelector('.error-message');
    if (oldError) {
        oldError.remove();
    }
    
    // 添加新的錯誤訊息
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#dc2626';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '5px';
    errorDiv.textContent = message;
    field.parentElement.appendChild(errorDiv);
}

// 清除欄位錯誤
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    field.style.borderColor = '';
    
    const errorDiv = field.parentElement.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// 驗證電子郵件格式
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 處理表單提交
async function handleSubmit(e) {
    e.preventDefault();
    
    // 驗證所有欄位
    if (!validatePage1()) {
        prevPage();
        return;
    }
    
    // 檢查滿意度問卷是否填寫完整
    const educationSatisfaction = document.querySelector('input[name="educationSatisfaction"]:checked');
    const environmentSatisfaction = document.querySelector('input[name="environmentSatisfaction"]:checked');
    const nursingSatisfaction = document.querySelector('input[name="nursingSatisfaction"]:checked');
    
    if (!educationSatisfaction || !environmentSatisfaction || !nursingSatisfaction) {
        alert('請填寫完整的滿意度問卷');
        return;
    }
    
    // 收集表單數據
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        gender: document.getElementById('gender').value,
        age: parseInt(document.getElementById('age').value),
        department: document.getElementById('department').value,
        educationSatisfaction: parseInt(educationSatisfaction.value),
        environmentSatisfaction: parseInt(environmentSatisfaction.value),
        nursingSatisfaction: parseInt(nursingSatisfaction.value)
    };
    
    // 顯示載入狀態
    const submitBtn = document.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '提交中...';
    submitBtn.disabled = true;
    
    try {
        // 發送數據到 Google Apps Script
        // 請將 YOUR_SCRIPT_URL 替換為您的 Google Apps Script Web App URL
        const scriptUrl = 'https://script.google.com/macros/s/AKfycbyp1IiNF4xI8DqdXgGRv10-9nUGjA6XOp1EShmKlMD1d9iEq_AAPVa0Yk_3zfUleP_ASw/exec'; // 需要在部署後替換
        
        // 使用 fetch API 提交 JSON 數據
        const response = await fetch(scriptUrl, {
            method: 'POST',
            mode: 'no-cors', // Google Apps Script Web App 需要 no-cors 模式
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        // 由於使用 no-cors，無法直接檢查 response
        // 但數據會正常提交到 Google Apps Script
        // 可以通過檢查試算表來確認數據是否寫入
        
        // 顯示成功訊息
        showSuccessMessage();
        
        // 重置表單
        document.getElementById('surveyForm').reset();
        currentPageNum = 1;
        updateProgress();
        
        // 3秒後可以重新填寫（可選）
        setTimeout(() => {
            const successMsg = document.getElementById('successMessage');
            const form = document.getElementById('surveyForm');
            successMsg.style.display = 'none';
            form.style.display = 'block';
            prevPage(); // 回到第一頁
        }, 5000);
        
    } catch (error) {
        console.error('提交錯誤:', error);
        showErrorMessage('提交失敗，請檢查網路連線或稍後再試。');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// 顯示成功訊息
function showSuccessMessage() {
    const form = document.getElementById('surveyForm');
    const successMsg = document.getElementById('successMessage');
    const errorMsg = document.getElementById('errorMessage');
    
    form.style.display = 'none';
    errorMsg.style.display = 'none';
    successMsg.style.display = 'block';
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 顯示錯誤訊息
function showErrorMessage(message) {
    const form = document.getElementById('surveyForm');
    const successMsg = document.getElementById('successMessage');
    const errorMsg = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    
    form.style.display = 'block';
    successMsg.style.display = 'none';
    errorMsg.style.display = 'block';
    errorText.textContent = message;
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
