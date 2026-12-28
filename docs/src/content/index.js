import gettingStarted from './pages/getting-started';
import variants from './pages/variants';
import customization from './pages/customization';
import theming from './pages/theming';
import allComponents from './pages/components';
import button from './pages/button';
import input from './pages/input';
import checkbox from './pages/checkbox';
import radio from './pages/radio';
import toggle from './pages/toggle';
import card from './pages/card';
import notif from './pages/notif';
import alert from './pages/alert';
import progress from './pages/progress';
import kbd from './pages/kbd';
import tooltip from './pages/tooltip';
import codeWindow from './pages/code';
import details from './pages/details';
import sidebar from './pages/sidebar';
import dropdown from './pages/dropdown';
import modal from './pages/modal';
import swap from './pages/swap';
import range from './pages/range';
import rating from './pages/rating';
import fieldset from './pages/fieldset';
import menu from './pages/menu';
import tabs from './pages/tabs';
import dock from './pages/dock';
import steps from './pages/steps';
import chat from './pages/chat';
import table from './pages/table';
import windowPage from './pages/window';
import timeline from './pages/timeline';
import divider from './pages/divider';
import loading from './pages/loading';
import skeleton from './pages/skeleton';
import toast from './pages/toast';
import indicator from './pages/indicator';
import join from './pages/join';
import corners from './pages/corners';
import frames from './pages/frames';
import frameMakerPage from './pages/frame-maker';
import fonts from './pages/fonts';
import recipeForms from './pages/recipe-forms';
import recipeFeedback from './pages/recipe-feedback';
import recipeStats from './pages/recipe-stats';
import recipeNavigation from './pages/recipe-navigation';
import recipeGameUi from './pages/recipe-game-ui';
import sitesPage from './pages/sites';
import jsCarousel from './pages/js-carousel';
import jsClipboard from './pages/js-clipboard';
import jsDialog from './pages/js-dialog';
import jsToast from './pages/js-toast';
import jsThemeSwitcher from './pages/js-theme-switcher';
import jsStepper from './pages/js-stepper';
import jsTypewriter from './pages/js-typewriter';

/* The order here is the order of the menu and of the previous / next links. */
export const groups = [
  { title: 'Start', pages: [gettingStarted, variants, customization, theming] },
  {
    title: 'Components',
    pages: [
      allComponents,
      // actions
      button, dropdown, modal, swap,
      // forms
      input, checkbox, radio, toggle, range, rating, fieldset,
      // navigation
      menu, tabs, dock, steps,
      // display
      card, notif, kbd, codeWindow, details, chat, table, windowPage, timeline, divider,
      // feedback
      alert, progress, tooltip, loading, skeleton, toast, indicator,
      // layout
      sidebar, join,
    ],
  },
  { title: 'Utilities', pages: [corners, frames, frameMakerPage, fonts] },
  { title: 'Recipes', pages: [recipeForms, recipeFeedback, recipeStats, recipeNavigation, recipeGameUi, sitesPage] },
  {
    title: 'Extra JS',
    pages: [jsCarousel, jsClipboard, jsDialog, jsToast, jsThemeSwitcher, jsStepper, jsTypewriter],
  },
];

groups.forEach((group) => group.pages.forEach((page) => (page.group = group.title)));

export const pages = groups.flatMap((group) => group.pages);

export const findPage = (slug) => pages.find((page) => page.slug === slug);

export function neighbours(slug) {
  const index = pages.findIndex((page) => page.slug === slug);
  return { previous: pages[index - 1], next: pages[index + 1] };
}
