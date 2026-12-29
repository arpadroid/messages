/**
 * @typedef {import('./message.types.js').MessageConfigType} MessageConfigType
 * @typedef {import('../messages/messages.js').default} MessagesComponent
 * @typedef {import('@arpadroid/ui').TruncateText} TruncateText
 * @typedef {import('@arpadroid/ui').Button} Button
 */
import { $attr, defineCustomElement, mergeObjects } from '@arpadroid/tools';
import { ListItem } from '@arpadroid/lists';

const html = String.raw;
class Message extends ListItem {
    /** @type {MessageConfigType} */
    _config = this._config;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    timeout;

    /**
     * Returns the default config.
     * @returns {MessageConfigType}
     */
    getDefaultConfig() {
        this.bind('onClose', 'onTextClick');
        this.i18nKey = 'messages.message';
        /** @type {MessageConfigType} */
        const config = {
            closeLabel: this.i18nText('lblDismiss'),
            classNames: ['message'],
            canClose: true,
            icon: 'chat_bubble',
            truncateLines: 1,
            listSelector: 'arpa-messages',
            hasTextToggle: false
        };

        return mergeObjects(super.getDefaultConfig(), config);
    }

    $initialize() {
        super.$initialize();
        this.hasProp('hasTextToggle') && this.actions?.add(this.onTextClick);
    }

    $canRender() {
        this._initializeListTemplate();
        return true;
    }

    hasClamp() {
        return !this.hasAttribute('truncate-content') && this.hasProp('truncateLines');
    }

    $renderTemplate() {
        return html`
            ${super.$renderTemplate()}
            <arpa-zone
                prepend-content
                name="${this.hasClamp() ? 'content' : 'contentWrapper'}"
                ${$attr({
                    childTarget: this.hasClamp() ? '.truncateText__content' : undefined
                })}
            >
                <arpa-node
                    on-click="{onClose}"
                    tag="icon-button"
                    owner-selector=".message"
                    name="closeButton"
                    class-names="iconButton--mini,message__closeButton"
                    icon="close"
                    variant="minimal"
                    tooltip="${this.getProp('closeLabel')}"
                    can-render="${this.hasProp('canClose')}"
                ></arpa-node>
            </arpa-zone>
        `;
    }

    //////////////////////////
    // #region Get
    /////////////////////////

    getTimeout() {
        return parseFloat(this.getProp('timeout'));
    }

    getContent() {
        return super.getContent() || this.getProp('text') || this.getI18nContent();
    }

    getI18nContent() {
        const i18nKey = this.getProp('i18n');
        return i18nKey ? html`<i18n-text key="${i18nKey}"></i18n-text>` : '';
    }

    getTruncateTextNode() {
        const { content } = this.nodes;
        return /** @type {TruncateText | null} */ (content?.tagName === 'TRUNCATE-TEXT' ? content : null);
    }

    canRenderRhs() {
        return super.canRenderRhs() || this.getProp('canClose');
    }

    _preRender() {
        super._preRender();
        this.handleTimeout();
    }

    handleTimeout() {
        const timeout = this.getTimeout();
        if (timeout) {
            this.timeout = setTimeout(() => this.close(), timeout * 1000);
        }
    }

    async $initializeNodes() {
        await super.$initializeNodes();
        /** @type {TruncateText | null} */
        this.truncateComponent = this.getTruncateTextNode();
        return true;
    }

    async $onComplete() {
        if (this.hasProp('hasTextToggle')) {
            this.nodes.main?.setAttribute('role', 'button');
            this.nodes.main?.setAttribute('tabindex', '0');
            this.nodes.main?.setAttribute('aria-label', 'Read more');
        }
        super.$onComplete();
        this.classList.add('message--open');
        return true;
    }

    disconnectedCallback() {
        this.timeout && clearTimeout(this.timeout);
    }

    // #endregion Lifecycle

    async close() {
        this.classList.add('message--closing');
        setTimeout(() => {
            this.listResource?.removeItem({ id: this.id });
            this.remove();
        }, 800);
    }

    /**
     * @param {Event} _event
     */
    onTextClick(_event) {
        this.truncateComponent?.toggleTruncate();
    }

    async onClose() {
        await this.promise;
        const { onClose } = this._config;
        typeof onClose === 'function' && onClose();
        this.close();
    }
}

defineCustomElement('arpa-message', Message);

export default Message;
