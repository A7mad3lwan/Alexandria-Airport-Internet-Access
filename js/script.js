document.addEventListener('DOMContentLoaded', function () {

    const submitBtn = document.querySelector('.submit-btn');

    function showToast(message) {
        const existing = document.getElementById('toast-popup');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.id = 'toast-popup';
        toast.innerHTML = '<span class="toast-icon">⚠</span><span class="toast-msg">' + message + '</span>';
        document.body.appendChild(toast);


        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                toast.classList.add('toast-show');
            });
        });


        setTimeout(() => {
            toast.classList.remove('toast-show');
            toast.classList.add('toast-hide');
            setTimeout(() => toast.remove(), 350);
        }, 3000);
    }

    submitBtn.addEventListener('click', function (e) {
        const mobile = document.querySelector('input[type="tel"]').value.trim();
        const email = document.querySelector('input[type="email"]').value.trim();
        const fullName = document.querySelector('input[type="text"]').value.trim();
        const mobileRegex = /^01[0125][0-9]{8}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!mobileRegex.test(mobile)) {
            e.preventDefault();
            showToast('Please Enter Valid Mobile Number');
            return;
        }

        if (!emailRegex.test(email)) {
            e.preventDefault();
            showToast('Please Enter Valid Email Address');
            return;
        }

        if (fullName.length < 3) {
            e.preventDefault();
            showToast('Please Enter Full Name');
            return;
        }
    });

});
