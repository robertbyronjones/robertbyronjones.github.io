class Marketo {

  /* Code Provided from Marketo */
  mktoFormChainHelper(formId) {
    if (window.mktoFormChainList.indexOf(formId) === -1) {
      window.mktoFormChainList.push(formId);
      this.mktoFormChain([formId]);
    }
  }

  mktoFormChain(formIds) {
    const config = {
      podId: drupalSettings.marketo_credentials.podid,
      munchkinId: drupalSettings.marketo_credentials.munchkinId,
      formIds
    };

    /* util */
    const arrayFrom = Function.prototype.call.bind(Array.prototype.slice);
    window.FormsPlus = window.FormsPlus || {
      allDescriptors: {},
      allMessages: {},
      detours: {}
    };

    /* const */
    const MKTOFORM_ID_ATTRNAME = 'data-formId';

    window.FormsPlus.tagWrappers = function(formEl) {
      /* common vars & aliases */
      const ANCESTORS_STOR = '.mktoFormRow',
        INPUTS_STOR = 'INPUT,SELECT,TEXTAREA,BUTTON',
        attrTag = 'id',
        _forEach = Array.prototype.forEach;

      /* utility fn to tag wrapper containers with inner form inputs */
      function tagMktoWrappers() {
        _forEach.call(formEl.querySelectorAll(ANCESTORS_STOR), (ancestor) => {
          ancestor.setAttribute(attrTag, '');
          _forEach.call(ancestor.querySelectorAll(INPUTS_STOR), (input) => {
            const currentTag = ancestor.getAttribute(attrTag);
            ancestor.setAttribute(attrTag, [currentTag || '', input.id, input.name !== input.id ? input.name : ''].join(' ').trim());
          });
        });
      }
      tagMktoWrappers();
    };


    /* fix inter-form label bug! */
    window.MktoForms2.whenRendered((form) => {
      const formEl = form.getFormElem()[0],
        rando = `_${new Date().getTime()}${Math.random()}`;
      window.FormsPlus.tagWrappers(formEl);
      arrayFrom(formEl.querySelectorAll('label[for]')).forEach((labelEl) => {
        const forEl = formEl.querySelector(`[id="${labelEl.htmlFor}"]`);
        if (forEl) {
          forEl.id = forEl.id + rando;
          labelEl.htmlFor = forEl.id;
        }
      });
      form.onSuccess(() => false);
    });

    /* chain, ensuring only one #mktoForm_nnn exists at a time */
    arrayFrom(config.formIds).forEach((formId) => {
      const loadForm = window.MktoForms2.loadForm.bind(window.MktoForms2, config.podId, config.munchkinId, formId),
        formEls = arrayFrom(document.querySelectorAll(`[${MKTOFORM_ID_ATTRNAME}="${formId}"]`));

      (function loadFormCb(formEls2) {
        const formEl = formEls2.shift();
        if (formEl) {
          formEl.id = `mktoForm_${formId}`;
        }

        loadForm(() => {
          if (formEl) {
            formEl.id = '';
            if (formEls.length) {
              loadFormCb(formEls);
            }
          }
        });
      }(formEls));
    });
  }
}
export default Marketo;