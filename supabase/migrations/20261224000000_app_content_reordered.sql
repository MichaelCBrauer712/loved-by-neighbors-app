-- The editing page can change the order of a list. Same history table, one more action.
alter table public.app_content_history drop constraint app_content_history_action_check;
alter table public.app_content_history add constraint app_content_history_action_check
  check (action in ('added', 'changed', 'published', 'hidden', 'removed', 'reordered'));
