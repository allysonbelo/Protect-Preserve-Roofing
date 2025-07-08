const { addFilter } = wp.hooks;
const { createHigherOrderComponent } = wp.compose;
const { Fragment, createElement } = wp.element;
const { InspectorControls } = wp.blockEditor;
const { PanelBody, CheckboxControl } = wp.components;

// Adiciona os atributos aos blocos
const addAttributes = (settings) => {
    if (typeof settings.attributes !== 'undefined') {
        settings.attributes.showOnDesktop = {
            type: 'boolean',
            default: true,
        };
        settings.attributes.showOnMobile = {
            type: 'boolean',
            default: true,
        };
    }

    if (!settings.supports) {
        settings.supports = {};
    }

    settings.supports.className = true;

    return settings;
};

addFilter('blocks.registerBlockType', 'bvc/add-attributes', addAttributes);

// Cria os controles no painel lateral do bloco
const withVisibilityControls = createHigherOrderComponent((BlockEdit) => {
    return (props) => {
        const { attributes, setAttributes, isSelected } = props;
        const { showOnDesktop, showOnMobile } = attributes;

        if (!isSelected) return createElement(BlockEdit, props);

        return createElement(
            Fragment,
            null,
            createElement(BlockEdit, props),
            createElement(
                InspectorControls,
                null,
                createElement(
                    PanelBody,
                    { title: 'Visibilidade por dispositivo', initialOpen: true },
                    createElement(CheckboxControl, {
                        label: 'Mostrar no Desktop',
                        checked: showOnDesktop,
                        onChange: (value) => setAttributes({ showOnDesktop: value }),
                    }),
                    createElement(CheckboxControl, {
                        label: 'Mostrar no Mobile',
                        checked: showOnMobile,
                        onChange: (value) => setAttributes({ showOnMobile: value }),
                    })
                )
            )
        );
    };
}, 'withVisibilityControls');

addFilter('editor.BlockEdit', 'bvc/add-controls', withVisibilityControls);

// Aplica classes CSS com base nos atributos
const applyVisibilityClass = (extraProps, blockType, attributes) => {
    const { showOnDesktop, showOnMobile } = attributes;

    if (typeof showOnDesktop !== 'undefined' && typeof showOnMobile !== 'undefined') {
        let classes = extraProps.className || '';

        if (!showOnDesktop && showOnMobile) {
            classes += ' only-mobile';
        } else if (showOnDesktop && !showOnMobile) {
            classes += ' only-desktop';
        } else if (!showOnDesktop && !showOnMobile) {
            classes += ' hide-all';
        }

        extraProps.className = classes.trim();
    }

    return extraProps;
};

addFilter('blocks.getSaveContent.extraProps', 'bvc/apply-class', applyVisibilityClass);

// Debug
console.log('Block Visibility Control ativo 🚀');
