    function LexiGlyph({ size = 16, className }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true, className },
        h('path', { d: 'M8 1.6l2.9 5H9.3v3.6H6.7V6.6H5.1z', fill: 'currentColor' }),
        h('path', { d: 'M3.2 13h9.6', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }),
        h('path', { d: 'M5.6 10.7h4.8', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round', opacity: 0.6 }),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        // Copy follows the host language when the locale service is mounted; otherwise the browser language decides.
        ctx.inject(['locale'], (ctx) => {
          ctx.effect(() => ctx.locale.register(NS, { zh: DICT.zh, en: DICT.en }), 'lexi-strike: dictionaries');
          tr = ctx.locale.bind(NS);
          localeStore = ctx.locale;
        });
        // The tab type only exists where the right sidebar is mounted.
        ctx.inject(['sidebarRightTabs'], (ctx) => {
          ctx.effect(() => ctx.sidebarRightTabs.register({
            id: PKG,
            kind: KIND,
            keepMounted: true,
            title: () => tr('tabTitle'),
            guide: [{ id: KIND, order: 60, title: () => tr('guideTitle'), description: () => tr('guideDesc'), icon: LexiGlyph }],
          }), 'lexi-strike: tab type');
        });
        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register(
          { name: 'sidebar.right.pane.tab', key: PKG },
          LexiStrikeBody,
        ));
      },
    };
  },
});
