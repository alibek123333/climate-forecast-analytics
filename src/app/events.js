// Shared events: the only "contract" between independent feature modules.
// Features import events from here, never from each other.
import { createAction } from '@reduxjs/toolkit';

export const experimentSelected = createAction('events/experimentSelected');
