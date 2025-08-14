import React from 'react'
import classes from './MealItem.module.css';
import MealItemForm from './MealItemForm';

const MealItem = (props) => {
  return (
    <li key={props.id} className={classes.meal}>
      <div>
        <h3>{props.name}</h3>
        <p className={classes.description}>{props.description}</p>
        <p className={classes.price}>${props.price.toFixed(2)}</p>
      </div>
      <div>
        <MealItemForm id={props.id} />
      </div>
    </li>
  )
}

export default MealItem