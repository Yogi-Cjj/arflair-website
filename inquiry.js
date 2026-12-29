(() => {
  for (const form of document.querySelectorAll('form[data-direct]')) {
    const submit = form.querySelector('[type=submit]');
    const status = form.querySelector('[role=status]');
    const notify = (message, error=false) => {
      status.textContent = message;
      status.style.color = error ? '#a52525' : '#11603d';
      status.focus();
    };
    let requestId;
    form.addEventListener('input', () => {
      if (form.dataset.sent) {
        delete form.dataset.sent;
        status.textContent = '';
        submit.disabled = false;
        submit.textContent = 'Send Inquiry';
        requestId = undefined;
      }
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (submit.disabled || !form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form));
      data.product ||= data.interest;
      delete data.interest;
      data.source = location.pathname;
      if (form.id === 'quote-request-form' && typeof quoteSourcePath === 'function') {
        data.source = quoteSourcePath() || location.pathname;
        data.quantity = document.getElementById('summary-quantity')?.textContent || data.quantity;
      }
      if (form.id === 'product-quote-form') {
        data.size = document.querySelector('.size-options input:checked')?.value || '';
      }
      const controls = [...form.querySelectorAll('input, select, textarea')].filter(el => !el.disabled);
      controls.forEach(el => el.disabled = true);
      submit.disabled = true;
      submit.textContent = 'Sending…';
      status.textContent = '';
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 18000);
      try {
        requestId ||= crypto.randomUUID();
        const response = await fetch('/api/inquiry', {
          method:'POST', headers:{'Content-Type':'application/json'},
          body:JSON.stringify({...data,form:form.id,requestId}), signal:controller.signal
        });
        if (response.status === 422) throw new Error('invalid');
        const result = await response.json();
        if (!response.ok || !result.saved || !/^[a-f0-9]{24}$/.test(result.id)) throw new Error();
        form.dataset.sent = 'true';
        submit.textContent = 'Inquiry received';
        notify('Thank you. ArFlair received your inquiry. Reference ' + result.id.slice(0,10) + '. We’ll reply by email.');
        document.dispatchEvent(new CustomEvent('inquiry-saved',{detail:form.id}));
      } catch (err) {
        submit.disabled = false;
        submit.textContent = 'Send Inquiry';
        notify(err.message === 'invalid' ? 'Check your email address, product and message, then try again.' :
          'We could not confirm receipt. Please retry or email sales@arflairresin.com directly.', true);
      } finally { clearTimeout(timer); controls.forEach(el => el.disabled = false); }
    });
    submit.disabled = false;
  }
})();
