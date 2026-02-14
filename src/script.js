paypal.Buttons({
    createOrder: function(data, actions) {
        return actions.order.create({
            purchase_units: [{
                description: "Donazione al sito web",
                amount: {
                    value: '1.00'
                }
            }]
        });
    },
    
    onApprove: function(data, actions) {
        return actions.order.capture().then(function(details) {
            alert('Grazie per la donazione, ' + details.payer.name.given_name + '!');
        });
    },
    // 3. Gestione errori
    onError: function (err) {
        console.error('Si è verificato un errore:', err);
        alert('Qualcosa è andato storto durante il pagamento.');
    }
}).render('#paypal-button-container');