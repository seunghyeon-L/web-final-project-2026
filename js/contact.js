// 문의하기 페이지: 입력 검사, 제출 성공 모달
// 폼은 실제로 전송하지 않는다. 검사를 통과하면 성공 모달만 보여 준다.

const nameField = document.querySelector('.field-name');
const emailField = document.querySelector('.field-email');
const typeField = document.querySelector('.field-type');
const messageField = document.querySelector('.field-message');

const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const typeSelect = document.querySelector('#type');
const messageInput = document.querySelector('#message');

const submitBtn = document.querySelector('.submit-btn');
const successModal = document.querySelector('.success-modal');
const modalClose = document.querySelector('.modal-close');

// 이메일 형식: "글자@글자.글자" 꼴인지 본다 (교안 안내대로 형식 검사 방법은 검색해 찾아 썼다)
const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// "문의 보내기"를 누르면 네 칸을 차례로 검사한다.
// 틀린 칸에는 error 클래스를 붙여 빨간 테두리와 안내 글을 보이고, 맞는 칸에서는 뗀다
submitBtn.addEventListener('click', function () {
  // 하나라도 틀리면 false 로 바꾼다
  let isValid = true;

  // 이름: 비어 있으면 오류
  if (nameInput.value === '') {
    nameField.classList.add('error');
    isValid = false;
  } else {
    nameField.classList.remove('error');
  }

  // 이메일: 형식에 맞지 않으면 오류 (비어 있어도 여기서 걸린다)
  if (emailRule.test(emailInput.value)) {
    emailField.classList.remove('error');
  } else {
    emailField.classList.add('error');
    isValid = false;
  }

  // 문의 유형: "유형 선택"(값이 '')이면 오류
  if (typeSelect.value === '') {
    typeField.classList.add('error');
    isValid = false;
  } else {
    typeField.classList.remove('error');
  }

  // 문의 내용: 비어 있으면 오류
  if (messageInput.value === '') {
    messageField.classList.add('error');
    isValid = false;
  } else {
    messageField.classList.remove('error');
  }

  // 모두 통과하면 성공 모달을 열고 입력한 내용을 비운다
  if (isValid) {
    successModal.classList.add('open');
    nameInput.value = '';
    emailInput.value = '';
    typeSelect.value = '';
    messageInput.value = '';
  }
});

modalClose.addEventListener('click', function () {
  successModal.classList.remove('open');
});
