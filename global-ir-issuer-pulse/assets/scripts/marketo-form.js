/* eslint no-undef: "error" */
/* eslint-env browser */
import { getCookie } from '../../assets/scripts/cookies.js';

class MarketoForm {
  constructor(el, msgOpts) {
    this.interval = 1000;
    this.form = el;
    this.successMessaging = msgOpts || {
      title: 'Thank you!',
      description: ''
    };
    this.urlParams = new URLSearchParams(window.location.search);

    const formIntval = setInterval(() => {
      const firstName = document.querySelectorAll('#LblFirstName');
      const lastName = document.querySelectorAll('#LblLastName');
      const arr = [];
      arr.push(firstName);
      arr.push(lastName);

      arr.forEach((item) => {
        if (item.length > 0) {
          clearInterval(formIntval);
          item.forEach((elem) => {
            const parentElem = elem.parentNode.parentNode.parentNode;
            const classPresent = parentElem.classList.contains('half-width');
            if (classPresent === false) {
              parentElem.className += ' half-width';
            }
          });
        }
      });
    }, 3000);
  }

  init() {
    this.addFormSubmit(0);
    this.placeholder(0);
    this.disableGlowTheme(0);
    this.hideGdprOnLoad(0);
    this.hideElqHp(0);
    this.resizeTextArea(0);
    this.resizeMultipleSelectField(0);
    this.showGDPR(0);
    this.fetchParent(0);
    this.addDatalayerFirstClick(0);
    this.addDatalayerScrollView(0);
    this.addUtmsourceValue(0);
    this.addUtmprogramidValue(0);
    this.addUtmmediumValue(0);
    this.styleNotYou(0);
    this.addWebPageUrl();
    this.addHiddenFields(0);
    this.embedOptionalText(0);
    this.onSelectValue(0);
  }

  ifExists(formOpened) {
    if (formOpened.querySelector('[name=nasdaqAsset]') && formOpened.querySelector('[name=nasdaqAsset]').value) {
      return 1;
    }
    return 0;
  }

  isRequired(formParent) {
    if (formParent.dataset.formCategory === 'solutions-popup-form' || formParent.dataset.formCategory === 'solutions-resources-bar' || formParent.dataset.formCategory === 'resource-center') {
      return 1;
    }
    return 0;
  }

  /* eslint-disable no-param-reassign */
  addHiddenFields(retries) {
    if (!(document.querySelector('#addHiddenFields'))) {
      if (this.form.querySelector('.mktoTemplateBox')) {
        const urlParams = new URLSearchParams(window.location.search);
        let utmsource = urlParams.get('utm_source');
        let utmmedium = urlParams.get('utm_medium');
        let utmprogramid = urlParams.get('utm_programid');
        let myWPTitle = null;

        const formParent = this.form.parentNode;
        if (formParent.dataset.formCategory === 'solutions-popup-form') {
          const myWPTitleParent = document.querySelector('.popupbg');
          if (myWPTitleParent) {
            const myWPTitleContainer = myWPTitleParent.querySelector('h2');
            if (myWPTitleContainer) {
              myWPTitle = myWPTitleContainer.textContent;
            }
          }
        }

        else if (formParent.dataset.formCategory === 'solutions-resources-bar') {
          const myWPTitleParent = formParent.parentNode.parentNode.querySelector('.resourcetextpopup');
          if (myWPTitleParent) {
            const myWPTitleContainer = myWPTitleParent.querySelector('h4');
            if (myWPTitleContainer) {
              myWPTitle = myWPTitleContainer.querySelector('a').textContent;
            }
          }
        }

        else if (formParent.dataset.formCategory === 'resource-center') {
          const myWPTitleParent = formParent.parentNode.parentNode;
          if (myWPTitleParent) {
            const myWPTitleContainer = myWPTitleParent.querySelector('.resource-center__overlay__title');
            if (myWPTitleContainer) {
              myWPTitle = myWPTitleContainer.textContent;
            }
          }
        }

        if (utmsource) {
          this.deleteCookie('leadSourceMostRecent');
          this.setCookie('leadSourceMostRecent', utmsource, 90);
        }
        else if (getCookie('leadSourceMostRecent')) {
          utmsource = getCookie('leadSourceMostRecent');
        }
        else {
          utmsource = 'Direct';
        }
        if (utmmedium) {
          this.deleteCookie('leadChannelMostRecent');
          this.setCookie('leadChannelMostRecent', utmmedium, 90);
        }
        else if (getCookie('leadChannelMostRecent')) {
          utmmedium = getCookie('leadChannelMostRecent');
        }
        else {
          utmmedium = 'Website';
        }
        if (utmprogramid) {
          this.deleteCookie('utmprogramid');
          this.setCookie('utmprogramid', utmprogramid, 90);
        }
        else if (getCookie('utmprogramid')) {
          utmprogramid = getCookie('utmprogramid');
        }
        else {
          utmprogramid = 'NULL';
        }
        const s = document.createElement('script');
        s.setAttribute('id', 'addHiddenFields');
        s.innerHTML = `MktoForms2.whenReady(function(form) {
          if (${this.isRequired(formParent)}) {
            if (${this.form.querySelectorAll('[name=nasdaqAsset]').length} > 0) {
              if (!(${this.ifExists(this.form)})) {
                form.addHiddenFields({
                  'nasdaqAsset':"${myWPTitle}",
                  'utmchannel':'',
                  'utmcreative':'',
                  'leadChannelMostRecent':'${utmmedium}',
                  'utmoffer':'',
                  'utmprogramid':'${utmprogramid}',
                  'leadSourceMostRecent':'${utmsource}',
                  'utmterm':'',
                  'gclid':'',
                  'ppccampaignid':''
                });
                form.submittable(true);
              }
            }
            else {
              form.addHiddenFields({
                'nasdaqAsset':"${myWPTitle}",
                'utmchannel':'',
                'utmcreative':'',
                'leadChannelMostRecent':'${utmmedium}',
                'utmoffer':'',
                'utmprogramid':'${utmprogramid}',
                'leadSourceMostRecent':'${utmsource}',
                'utmterm':'',
                'gclid':'',
                'ppccampaignid':''
              });
              form.submittable(true);
            }
          }
        });`;
        document.head.appendChild(s);
        return;
      }

      if (this.check(retries)) {
        return;
      }
      setTimeout(() => this.addHiddenFields(retries + 1), this.interval);
    }
  }

  addWebPageUrl() {
    if (!(document.querySelector('#addWebPageUrl'))) {
      const s = document.createElement('script');
      const url = window.location.href;
      s.setAttribute('id', 'addWebPageUrl');
      s.innerHTML = `MktoForms2.whenReady(function(form) {form.addHiddenFields({'webPageURL':'${url}'}); form.submittable(true); });`;
      document.head.appendChild(s);
    }
  }

  onSelectValue(retries) {
    const location = this.form.querySelector('select#Country');
    const state = this.form.querySelectorAll('select#State');
    if (state && location) {
      location.addEventListener('change', () => this.resizeSelect(location));
    }
    else if (location && !state) {
      const parentContainer = location.closest('.mktoFormRow#Country');
      parentContainer.style.width = '100%';
      parentContainer.style.paddingRight = '0';
    }

    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.onSelectValue(retries + 1), this.interval);
  }

  resizeSelect(location) {
    const parentContainer = location.closest('.mktoFormRow#Country');
    if (location.value !== 'United States') {
      parentContainer.style.width = '100%';
      parentContainer.style.paddingRight = '0';
    }
    else {
      parentContainer.style.width = '60%';
      parentContainer.style.paddingRight = '10px';
    }
  }

  styleNotYou(retries) {
    const notYou = this.form.querySelector('.mktoNotYou');
    if (notYou) {
      const notYouParent = notYou.closest('.contentbg');
      if (notYouParent) {
        const classExist = notYouParent.classList.contains('hide-content');
        const flexContent = notYouParent.classList.contains('flex-content');
        if (!classExist && !flexContent) {
          notYouParent.classList += ' hide-content flex-content';
        }

        const firstParent = notYouParent.closest('.resourcepopup');
        if (firstParent) {
          const removeFixedHeight = firstParent.querySelector('.resourcemid');
          const autoHeightExist = removeFixedHeight.classList.contains('autoHeight');
          if (removeFixedHeight && !autoHeightExist) {
            removeFixedHeight.classList += ' autoHeight';
          }
        }
        return;
      }
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.styleNotYou(retries + 1), this.interval);
  }

  embedOptionalText(retries) {
    const formIntval = setTimeout(() => {
      const parentLabel = document.querySelectorAll('.mktoFormRow .mktoLabel');
      if (parentLabel) {
        clearTimeout(formIntval);
        parentLabel.forEach((item) => {
          const isRequired = item.closest('.mktoFieldWrap.mktoRequiredField');
          if (!isRequired) {
            item.classList.add('mkto-optional');
          }
        });
      }
    }, 3000);
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.embedOptionalText(retries + 1), this.interval);
  }

  fetchParent(retries) {
    const sidebar = document.querySelector('.support-sidebar');
    if (sidebar) {
      const sidebarfirstChild = sidebar.children;
      const parent = sidebar.closest('.layout--right-rail');
      const flexZone = sidebar.parentElement.classList.contains('layout--main');
      if (!parent && flexZone) {
        sidebar.classList.add('alignCenter');
      }
      else if (sidebarfirstChild.length === 1 && sidebarfirstChild[0].className === 'support-newsletter-signup support-sidebar__section' && parent) {
        sidebar.classList.add('alignCenter', 'right-rail-side-bar');
      }
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.fetchParent(retries + 1), this.interval);
  }

  showGDPR(retries) {
    const country = this.form.querySelector('select#Country');

    if (country) {
      country.addEventListener('change', () => this.showText());
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.showGDPR(retries + 1), this.interval);
  }

  addDatalayerScrollView(retries) {
    const emailField = this.form.querySelector('[name=Email]');
    if (emailField) {
      this.scrollView = 0;
      window.addEventListener('scroll', e => this.checkIfFormInView(e));
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.addDatalayerScrollView(retries + 1), this.interval);
  }

  // eslint-disable-next-line no-unused-vars
  checkIfFormInView(e) {
    if (this.scrollView === 0) {
      const currentForm = this.form.getBoundingClientRect();
      if (currentForm.top < window.innerHeight && currentForm.bottom > 0) {
        const formParent = this.form.parentNode;
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'form-view',
          formName: formParent.dataset.formName,
          formId: formParent.dataset.formId,
          formCategory: formParent.dataset.formCategory
        });
        this.scrollView = 1;
      }
    }
  }

  addDatalayerFirstClick(retries) {
    const emailField = this.form.querySelector('[name=Email]');
    if (emailField) {
      this.firstClick = 0;
      this.formFieldsList = this.form.querySelectorAll('input, select, textarea');
      this.firstClickEventListener = this.firstClickEventListener.bind(this);
      for (let i = 0; i < this.formFieldsList.length; i++) {
        this.formFieldsList[i].addEventListener('click', () => this.firstClickEventListener());
      }
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.addDatalayerFirstClick(retries + 1), this.interval);
  }

  firstClickEventListener() {
    if (this.firstClick === 0) {
      this.firstClick = 1;
      const formParent = this.form.parentNode;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'form-change',
        formName: formParent.dataset.formName,
        formId: formParent.dataset.formId,
        formCategory: formParent.dataset.formCategory
      });
    }
    else {
      for (let i = 0; i < this.formFieldsList.length; i++) {
        this.formFieldsList[i].removeEventListener('click', this.firstClickEventListener, true);
      }
    }
  }

  hideElqHp(retries) {
    const elqHpField = this.form.querySelector('[name=elqhp]');
    if (elqHpField) {
      elqHpField.value = true;
      const elqHpFieldParent = elqHpField.parentNode;
      elqHpFieldParent.classList.remove('mktoRequiredField');
      elqHpFieldParent.style.display = 'none';
      return;
    }
    if (retries > 20) {
      return;
    }
    setTimeout(() => this.hideElqHp(retries + 1), this.interval);
  }

  setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + 24 * 60 * 60 * 1000 * days);
    // eslint-disable-next-line prefer-template
    document.cookie = name + '=' + value + ';path=/;expires=' + d.toGMTString();
  }

  deleteCookie(name) {
    this.setCookie(name, '', -1);
  }

  addUtmsourceValue(retries) {
    const utmsource = this.form.querySelector('[name=leadSourceMostRecent]');
    if (utmsource) {
      const utmsourceParam = this.urlParams.get('utm_source');
      if (utmsourceParam) {
        utmsource.value = utmsourceParam;
        this.deleteCookie('leadSourceMostRecent');
        this.setCookie('leadSourceMostRecent', utmsourceParam, 90);
      }
      else if (getCookie('leadSourceMostRecent')) {
        utmsource.value = getCookie('leadSourceMostRecent');
      }
      else {
        utmsource.value = 'Direct';
      }
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.addUtmsourceValue(retries + 1), this.interval);
  }

  addUtmprogramidValue(retries) {
    const utmprogramid = this.form.querySelector('[name=utmprogramid]');
    if (utmprogramid) {
      const utmprogramidParam = this.urlParams.get('utm_programid');
      if (utmprogramidParam) {
        utmprogramid.value = utmprogramidParam;
        this.deleteCookie('utmprogramid');
        this.setCookie('utmprogramid', utmprogramidParam, 90);
      }
      else if (getCookie('utmprogramid')) {
        utmprogramid.value = getCookie('utmprogramid');
      }
      else {
        utmprogramid.value = 'NULL';
      }
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.addUtmprogramidValue(retries + 1), this.interval);
  }

  addUtmmediumValue(retries) {
    const utmmedium = this.form.querySelector('[name=leadChannelMostRecent]');
    if (utmmedium) {
      const utmmediumParam = this.urlParams.get('utm_medium');
      if (utmmediumParam) {
        utmmedium.value = utmmediumParam;
        this.deleteCookie('leadChannelMostRecent');
        this.setCookie('leadChannelMostRecent', utmmediumParam, 90);
      }
      else if (getCookie('leadChannelMostRecent')) {
        utmmedium.value = getCookie('leadChannelMostRecent');
      }
      else {
        utmmedium.value = 'Website';
      }
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.addUtmmediumValue(retries + 1), this.interval);
  }

  validator(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  addFormSubmit(retries) {
    const submitButton = this.form.querySelector('button[type=submit]');
    if (submitButton) {
      if (this.form.querySelector('.mktoTemplateBox')) {
        submitButton.addEventListener('click', e => this.handleFormSubmissionKnownUser(e));
      }
      else {
        this.form.addEventListener('submit', e => this.handleFormSubmission(e));
      }
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.addFormSubmit(retries + 1), this.interval);
  }

  placeholder(retries) {
    const formTimeout = setTimeout(() => {
      const footerForm = document.querySelector('.footer__form-container form');
      if (footerForm) {
        const emailEle = footerForm.querySelector('.mktoFormRow #Email');
        if (emailEle) {
          clearTimeout(formTimeout);
          emailEle.setAttribute('placeholder', 'E-mail Address');
        }
      }
    }, 3000);
    const formTimeout1 = setTimeout(() => {
      const phone = this.form.querySelector('.mktoFormRow #Phone');
      if (phone) {
        clearTimeout(formTimeout1);
        phone.setAttribute('placeholder', '123 - 456 - 7890');
      }
    }, 3000);
    const emailPlaceholder = setTimeout(() => {
      const email = this.form.querySelector('.mktoFormRow #Email');
      if (email) {
        clearTimeout(emailPlaceholder);
        email.setAttribute('placeholder', 'example@yourdomain.com');
      }
    }, 3000);
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.placeholder(retries + 1), this.interval);
  }

  clearCookies() {
    this.deleteCookie('utmprogramid');
    this.deleteCookie('leadChannelMostRecent');
    this.deleteCookie('leadSourceMostRecent');
  }

  async showText() {
    const textEle = this.form.querySelectorAll('.mktoHtmlText.mktoHasWidth');
    textEle.forEach((data) => {
      const parentEl = data.closest('.mktoFormRow');
      const classExist = parentEl.classList.contains('showText');
      if (classExist === false) {
        parentEl.classList.add('showText');
      }
    });

    if (textEle.length === 0) {
      const placeholderText = this.form.querySelectorAll('.mktoFormRow.showText');
      placeholderText.forEach((item) => {
        item.classList.remove('showText');
      });
    }
  }

  addDatalayerSubmit() {
    const formParent = this.form.parentNode;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'form-submit',
      formName: formParent.dataset.formName,
      formId: formParent.dataset.formId,
      formCategory: formParent.dataset.formCategory
    });
  }

  addDatalayerError() {
    const formParent = this.form.parentNode;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'form-error',
      formName: formParent.dataset.formName,
      formError: this.invalidElementsList.length > 0 ? `${this.invalidElementsList[0].getAttribute('name')} has error` : `${this.nonMandatoryInvalidElements[0].getAttribute('name')} has error`,
      formId: formParent.dataset.formId,
      formCategory: formParent.dataset.formCategory
    });
  }

  async handleFormSubmission(e) {
    const form = e.target;
    await this.validator(250);
    const formValid = this.validateForm(form);
    if (!formValid) {
      this.addDatalayerError();
    }
    const elqHpVal = window.jQuery('input[name="elqhp"]').val();
    if (formValid && elqHpVal && elqHpVal === 'true') {
      this.addDatalayerSubmit();
      this.showSuccess(this.form);
      this.clearCookies();
    }
    else {
      // Submission Failed
    }
  }

  async handleFormSubmissionKnownUser(e) {
    const form = e.target.parentElement.parentElement.parentElement;
    await this.validator(250);
    const formValid = this.validateForm(form);
    if (formValid) {
      // Show success.
      this.showSuccess(this.form);
      this.clearCookies();
    }
    else {
      // Submission Failed
    }
  }

  addClasses(form) {
    const childContainer = form.querySelector('.form__success-msg');
    if (childContainer) {
      let parentContainer = childContainer.parentElement.closest('.contentbg');
      let overlay = childContainer.parentElement.closest('.container');
      let contactGrid = childContainer.parentElement.closest('.contact-form__grid');
      if (parentContainer) {
        parentContainer = parentContainer.classList.add('flex-content');
      }
      else if (overlay) {
        overlay = overlay.parentElement.classList.add('hide-first-content');
      }
      else if (contactGrid) {
        console.log(contactGrid);
        contactGrid = contactGrid.classList.add('hide-first-content');
      }
    }
    else {
      const placeholderText = form.querySelectorAll('.contentbg.flex-content');
      const placeholderText2 = form.querySelectorAll('.popupbar.hide-first-content');
      const embeddedForms = form.querySelectorAll('.contact-form__grid.hide-first-content');
      if (placeholderText) {
        placeholderText.forEach((item) => {
          item.classList.remove('flex-content');
        });
      }

      if (placeholderText2) {
        placeholderText2.forEach((item) => {
          item.classList.remove('hide-first-content');
        });
      }

      if (embeddedForms) {
        embeddedForms.forEach((items) => {
          items.classList.remove('hide-first-content');
        });
      }
    }
  }

  validateForm(form) {
    const validateElements = form.querySelectorAll('.mktoRequired');
    let invalidElements = 0;
    this.invalidElementsList = [];
    this.nonMandatoryInvalidElements = [];
    validateElements.forEach((elements) => {
      if (!(elements.classList.contains('mktoValid'))) {
        invalidElements++;
        this.invalidElementsList.push(elements);
      }
    });
    if (invalidElements === 0) {
      this.nonMandatoryInvalidElements = form.querySelectorAll('.mktoInvalid');
      if (this.nonMandatoryInvalidElements.length === 0) {
        return true;
      }
    }
    return false;
  }

  showSuccess(el) {
    const parentElement = el.parentNode;
    const parentdiv = document.createElement('div');
    parentdiv.className = 'form__success-msg';
    const childspan = document.createElement('span');
    childspan.className = 'form__success-msg__icon';
    childspan.setAttribute('aria-hidde', 'true');
    const title = document.createElement('h3');
    title.className = 'form__success-msg__title';
    title.innerText = `${this.successMessaging.title}`;
    const description = document.createElement('p');
    description.className = 'form__success-msg__description';
    description.innerText = `${this.successMessaging.description}`;

    parentdiv.appendChild(childspan);
    parentdiv.appendChild(title);
    parentdiv.appendChild(description);

    // Creating close button
    const close = document.createElement('div');
    close.className = 'form__close mktoButtonRow';
    const closespan = document.createElement('span');
    closespan.className = 'mktoButtonWrap mktoNative';
    const closebutton = document.createElement('button');
    closebutton.className = 'mktoButton';
    closebutton.setAttribute('type', 'button');
    closebutton.innerText = 'CLOSE';

    close.appendChild(closespan);
    close.appendChild(closebutton);

    parentdiv.appendChild(close);

    parentElement.replaceChild(parentdiv, el);
    parentElement.querySelector('.form__success-msg').scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (parentElement.querySelector('.mktoNotYou')) {
      parentElement.querySelector('.mktoNotYou').style.display = 'none';
    }

    close.addEventListener('click', () => this.closeOverlay(parentElement));
    this.addClasses(parentElement);
  }

  closeOverlay(parentElement) {
    const arrParent = [];
    arrParent.push('.resourcepopup');
    arrParent.push('.resource-center__overlay');
    // arrParent.push('.popupbg');

    arrParent.forEach((item) => {
      if (item.length > 0) {
        const parentExist = parentElement.closest(item);
        const noScroll = document.body.classList.contains('no-scroll');
        if (parentExist) {
          parentExist.classList.remove('open');
          if (noScroll) {
            document.body.classList.remove('no-scroll');
          }
          window.history.pushState(null, '', window.location.href.split('#')[0]);
        }
      }
    });

    const requestDemo = parentElement.closest('.popupbg');
    if (requestDemo) {
      requestDemo.style.display = 'none';
      window.history.pushState(null, '', window.location.href.split('#')[0]);
    }
  }

  /* eslint-disable no-param-reassign */
  disableGlowTheme(retries) {
    const glowThemeCss = document.querySelector('#mktoForms2ThemeStyle');
    if (glowThemeCss) {
      glowThemeCss.disabled = true;
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.disableGlowTheme(retries + 1), this.interval);
  }

  hideGdprOnLoad(retries) {
    const countryField = this.form.querySelector('select[name="Country"]');
    if (countryField) {
      countryField.value = 'United States';
      const changeEvent = new Event('change');
      countryField.dispatchEvent(changeEvent);
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.hideGdprOnLoad(retries + 1), this.interval);
  }

  resizeTextArea(retries) {
    const textAreas = this.form.querySelectorAll('textarea');
    if (textAreas.length > 0) {
      textAreas.forEach((textArea) => {
        textArea.setAttribute('rows', 4);
      });
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.resizeTextArea(retries + 1), this.interval);
  }

  resizeMultipleSelectField(retries) {
    const multipleSelectFields = this.form.querySelectorAll('select[multiple="multiple"]');
    if (multipleSelectFields.length > 0) {
      multipleSelectFields.forEach((multipleSelectField) => {
        multipleSelectField.setAttribute('size', 4);
      });
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.resizeMultipleSelectField(retries + 1), this.interval);
  }

  populateHiddenProducts(item, retries) {
    const hiddenProductFamily = item.querySelector('[name=leadProductFamilyMostRecent]');
    const hiddenProductInterest = item.querySelector('[name=leadProductInterestMostRecent]');
    if (hiddenProductFamily && hiddenProductInterest) {
      const { productFamily } = item.dataset;
      const { productInterest } = item.dataset;
      hiddenProductFamily.value = productFamily;
      hiddenProductInterest.value = productInterest;
      return;
    }
    if (this.check(retries)) {
      return;
    }
    setTimeout(() => this.populateHiddenProducts(item, retries + 1), this.interval);
  }

  check(retries) {
    if (retries > 10) {
      return true;
    }
    return false;
  }
}

export default MarketoForm;
