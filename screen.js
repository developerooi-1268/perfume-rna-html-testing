var stayTunedSection = document.getElementById('stay_tuned');
var checkoutScreen = document.getElementById('checkout-screen');
var cartScreen = document.getElementById('cart-screen-root');
var paymentSuccessScreen = document.getElementById('payment-success-screen');
var collectionsScreen = document.getElementById('collections-screen-root');
var homeScreen = [document.getElementById('footer-section'), document.getElementById('home-banner'),document.getElementById('first-content'), document.getElementById('second-content'), document.getElementById('second-half-content'), document.getElementById('third-content'),
                      document.getElementById('fourth-content'),
                      document.getElementById('fifth-content')];
var termScreen = document.getElementById('terms-and-agreement-section');
const orderSection = document.getElementById("order-section");
const signUpSection = document.getElementById("sign_up");
const loginSection = document.getElementById("login-page");

function closeOrderScreen() {
    orderSection.style.display = "none";
    homeScreen.forEach(element => {
            element.style.display = "flex";
    });
}

function openOrderScreen() {
    orderSection.style.display = "block";
    homeScreen.forEach(element => {
            element.style.display = "none";
    });
}

function closeLoginScreen() {
    loginSection.style.display = "none";
    homeScreen.forEach(element => {
            element.style.display = "flex";
    });
}

function openLoginScreen() {
    loginSection.style.display = "flex";
    signUpSection.style.display = "none";
    homeScreen.forEach(element => {
            element.style.display = "none";
    });
}

function closeSignUpScreen() {
    signUpSection.style.display = "none";
    homeScreen.forEach(element => {
            element.style.display = "flex";
    });
}

function openSignUpScreen() {
    signUpSection.style.display = "flex";
    loginSection.style.display = "none";
    homeScreen.forEach(element => {
            element.style.display = "none";
    });
}



function openTermScreen() {
        termScreen.style.display = "block";
        checkoutScreen.style.display = "none";
        collectionsScreen.style.display = "none";
        cartScreen.style.display = "none";
        homeScreen.forEach(element => {
            element.style.display = "none";
        });
}

function closeTermScreen() {
        termScreen.style.display = "none";
        checkoutScreen.style.display = "none";
        collectionsScreen.style.display = "none";
        cartScreen.style.display = "none";
        homeScreen.forEach(element => {
            element.style.display = "flex";
        });
}

function openCheckoutScreen() {
        checkoutScreen.style.display = "block";
        collectionsScreen.style.display = "none";
        cartScreen.style.display = "none";
        homeScreen.forEach(element => {
            element.style.display = "none";
        });
    }

    function closeCheckoutScreen() {
        checkoutScreen.style.display = "none";
        collectionsScreen.style.display = "none";
        cartScreen.style.display = "none";
        homeScreen.forEach(element => {
            element.style.display = "flex";
        });
    }

    function openCollectionsScreen() {
        checkoutScreen.style.display = "none";
        collectionsScreen.style.display = "block";
        cartScreen.style.display = "none";
        homeScreen.forEach(element => {
            element.style.display = "none";
        });
    }

    function closeCollectionsScreen() {
        checkoutScreen.style.display = "none";
        collectionsScreen.style.display = "none";
        cartScreen.style.display = "none";
        homeScreen.forEach(element => {
            element.style.display = "flex";
        });
    }

    function openCartScreen() {
        checkoutScreen.style.display = "none";
        collectionsScreen.style.display = "none";
        cartScreen.style.display = "block";
        homeScreen.forEach(element => {
            element.style.display = "none";
        });
    }

    function closeCartScreen() {
        checkoutScreen.style.display = "none";
        collectionsScreen.style.display = "none";
        cartScreen.style.display = "none";
        homeScreen.forEach(element => {
            element.style.display = "flex";
        });
    }

    function openPaymentSuccessScreen() {
        paymentSuccessScreen.style.display = "flex";
        checkoutScreen.style.display = "none";
        collectionsScreen.style.display = "none";
        cartScreen.style.display = "none";
        homeScreen.forEach(element => {
            element.style.display = "none";
        });
    }

    function closePaymentSuccessScreen() {
        paymentSuccessScreen.style.display = "none";
        checkoutScreen.style.display = "none";
        collectionsScreen.style.display = "none";
        cartScreen.style.display = "none";
        homeScreen.forEach(element => {
            element.style.display = "flex";
        });
    }
