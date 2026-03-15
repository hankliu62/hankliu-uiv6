import React, { useState } from 'react';
import pick from 'lodash/pick';
import type { CheckboxChangeEvent } from '../checkbox';
import Checkbox from '../checkbox';
import Collapse from '../collapse';
import List, { isAllChecked } from './list';
import type { CheckListGroupsProps, CheckListProps } from './interfaces';

function stopPropagation(e: any) {
  e.stopPropagation();
}

function Groups(props: CheckListGroupsProps) {
  const [showAll] = useState(false);
  const toggleListSelectAll = (e: CheckboxChangeEvent, index: number) => {
    const { groups, value = [], onChange } = props;
    const { options } = groups[index];
    if (e.target.checked) {
      const result: any[] = [];
      options.forEach((opt: any) => {
        const { value: optValue, disabled } = opt;
        if (disabled) return;
        result.push(optValue);
      });
      value[index] = result;
    } else {
      value[index] = [];
    }
    onChange(value);
  };
  const renderTitle = (group: CheckListProps, idx: number) => {
    const { value, disabled: propsDisabled } = props;
    const { title, subtitle, disabled, options } = group;
    const allChecked = isAllChecked(value[idx] ?? [], options);
    return (
      <span onClick={stopPropagation}>
        <Checkbox
          disabled={propsDisabled || disabled}
          indeterminate={(!allChecked && value[idx] && value[idx].length) as boolean}
          checked={allChecked}
          onChange={(e: CheckboxChangeEvent) => toggleListSelectAll(e, idx)}
        >
          {title}
        </Checkbox>
        {subtitle ? <span className="hlui-head-subtitle">{subtitle}</span> : null}
      </span>
    );
  };
  const handleListChange = (v: any[], idx: number) => {
    const { value = [], onChange } = props;
    value[idx] = v;
    onChange(value);
  };
  const {
    max,
    value = [],
    moreSelect,
    moreSelectProps,
    locale,
    disabled,
    groups,
    className = '',
    onCollapseChange,
  } = props;
  let classNames = className;
  const colProps = pick(props, ['style', 'activeKey', 'defaultActiveKey', 'bordered', 'accordion']);
  classNames += ' hlui-checklist-groups';
  let results: any[] = [];
  if (!max || showAll) {
    results = groups;
  } else {
    results = groups.slice(0, max);
  }
  const collapseItems = results.length
    ? results.map((group: any, idx: number) => ({
        key: group.key,
        label: renderTitle(group, idx),
        children: (
          <List
            moreSelect={moreSelect}
            moreSelectProps={moreSelectProps}
            locale={locale}
            disabled={disabled}
            {...group}
            value={value[idx] || []}
            onChange={(v: any[]) => handleListChange(v, idx)}
          />
        ),
      }))
    : [];

  return (
    <Collapse {...colProps} className={classNames} onChange={onCollapseChange} items={collapseItems} />
  );
}

export default Groups;
